#!/usr/bin/env python3
"""Recalcul indépendant des nombres du DM ViT industriel (stdlib uniquement)."""
from math import exp, isclose, sqrt

D, HEADS, DEPTH, BATCH = 768, 12, 12, 8
H = W = 1024
DTYPE_BYTES = 2  # FP16


def vit_summary(patch: int) -> dict[str, float | int]:
    n = (H // patch) * (W // patch)
    seq = n + 1  # [CLS]
    # Un bloc Pre-LN: QKV, projection de sortie, MLP 4D et deux LayerNorm affines.
    block_params = 12 * D * D + 13 * D
    patch_params = (3 * patch * patch) * D + D
    position_params = seq * D  # positions apprises pour une résolution fixe
    cls_params = D
    final_norm_params = 2 * D
    classifier_params = D * 2 + 2
    params = (DEPTH * block_params + patch_params + position_params + cls_params
              + final_norm_params + classifier_params)

    dense_mac = 12 * seq * D * D  # QKV + sortie + deux projections MLP
    attention_mac = 2 * seq * seq * D  # QK^T et AV, toutes têtes confondues
    block_mac = dense_mac + attention_mac
    all_blocks_mac = DEPTH * block_mac
    scores_per_head = seq * seq
    scores_all_heads = HEADS * scores_per_head
    attention_bytes_one_layer_batch = BATCH * scores_all_heads * DTYPE_BYTES
    token_bytes = BATCH * seq * D * DTYPE_BYTES

    return {
        "patch": patch,
        "patch_count": n,
        "sequence_length": seq,
        "scores_per_head": scores_per_head,
        "scores_all_heads": scores_all_heads,
        "block_parameters": block_params,
        "total_parameters": params,
        "weight_memory_MiB_FP16": params * DTYPE_BYTES / 2**20,
        "dense_MAC_per_block": dense_mac,
        "attention_MAC_per_block": attention_mac,
        "total_MAC_12_blocks": all_blocks_mac,
        "FLOP_12_blocks_if_2_per_MAC": 2 * all_blocks_mac,
        "attention_maps_MiB_one_layer_B8_FP16": attention_bytes_one_layer_batch / 2**20,
        "attention_maps_GiB_all_12_layers_B8_FP16": attention_bytes_one_layer_batch * DEPTH / 2**30,
        "token_activations_MiB_B8_FP16": token_bytes / 2**20,
    }


def miniature_attention() -> tuple[list[list[float]], list[list[float]]]:
    # Q=K=V=X, X=[[1,0],[0,1]], d_k=2. Stable two-entry row softmax.
    diagonal = exp(1 / sqrt(2)) / (exp(1 / sqrt(2)) + 1)
    off_diagonal = 1 - diagonal
    return ([[diagonal, off_diagonal], [off_diagonal, diagonal]],
            [[diagonal, off_diagonal], [off_diagonal, diagonal]])


if __name__ == "__main__":
    expected = {
        16: {"patch_count": 4096, "sequence_length": 4097,
             "scores_per_head": 16785409, "scores_all_heads": 201424908,
             "total_parameters": 88795394,
             "total_MAC_12_blocks": 657365944320},
        32: {"patch_count": 1024, "sequence_length": 1025,
             "scores_per_head": 1050625, "scores_all_heads": 12607500,
             "total_parameters": 88205570,
             "total_MAC_12_blocks": 106423142400},
    }
    for p in (16, 32):
        result = vit_summary(p)
        for key, value in expected[p].items():
            assert result[key] == value, (p, key, result[key], value)
        print(f"p={p}: {result}")

    weights, outputs = miniature_attention()
    assert all(isclose(sum(row), 1.0, abs_tol=1e-12) for row in weights)
    assert all(isclose(a, b, abs_tol=1e-12)
               for row_a, row_b in zip(weights, outputs)
               for a, b in zip(row_a, row_b))
    assert isclose(weights[0][0], 0.6697615493266569, abs_tol=1e-12)
    assert isclose(weights[0][1], 0.3302384506733431, abs_tol=1e-12)
    print("Mini-attention weights / outputs:", weights, outputs)
    print("All arithmetic assertions passed.")
