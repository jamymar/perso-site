"""Vérifie les résultats numériques du devoir Régularisation et Dropout."""
import numpy as np

# Échelles de pénalité après passage moyenne -> somme.
N = 100
batch_size = 20
lam = 0.03
assert np.isclose(N * lam, 3.0)
assert np.isclose(batch_size * lam, 0.6)
# En gardant lambda au lieu de multiplier par la taille, la pénalité relative
# dans une somme de batch devient 1 / batch_size de celle de l'objectif moyen.
assert np.isclose(lam / (batch_size * lam), 1.0 / batch_size)

# Pénalités et sous-gradient L1.
theta = np.array([2.0, 0.0, -1.0])
lam2 = 0.04
lam1 = 0.1
omega2 = 0.5 * float(theta @ theta)
penalty2 = lam2 * omega2
gradient2 = lam2 * theta
omega1 = float(np.sum(np.abs(theta)))
penalty1 = lam1 * omega1
np.testing.assert_allclose([omega2, penalty2, omega1, penalty1],
                           [2.5, 0.1, 3.0, 0.3])
np.testing.assert_allclose(gradient2, [0.08, 0.0, -0.04])
assert np.isclose(1.0 / (50 * 4.0), 0.005)  # Gaussian prior MAP, mean NLL
assert np.isclose(1.0 / (50 * 0.5), 0.04)   # Laplace prior MAP, mean NLL

# Dropout inversé, espérance et variance conditionnelles.
rng = np.random.default_rng(20250308)
h = np.array([2.0, -1.0])
p = 0.25
q = 1.0 - p
n_samples = 300_000
mask = (rng.random((n_samples, h.size)) < q).astype(float)
dropped = mask * h[None, :] / q
mean_empirical = dropped.mean(axis=0)
variance_empirical = dropped.var(axis=0)
mean_exact = h
variance_exact = h**2 * p / q
np.testing.assert_allclose(mean_empirical, mean_exact, atol=0.015, rtol=0.0)
np.testing.assert_allclose(variance_empirical, variance_exact, atol=0.015, rtol=0.0)
np.testing.assert_allclose(variance_exact, [4.0 / 3.0, 1.0 / 3.0])
assert np.isclose(q * h[0], 1.5)
assert np.isclose(q * h[1], -0.75)
assert np.isclose(np.cov(dropped.T, ddof=0)[0, 1], 0.0, atol=0.01)

# SGD couplé et decay multiplicatif découplé.
theta_t = 2.0
g_t = 0.3
eta = 0.1
lam_wd = 0.2
sgd_l2 = theta_t - eta * (g_t + lam_wd * theta_t)
sgd_decay = (1.0 - eta * lam_wd) * theta_t - eta * g_t
np.testing.assert_allclose(sgd_l2, 1.93)
np.testing.assert_allclose(sgd_decay, sgd_l2)

# Un préconditionneur scalaire fixe illustre la différence couplé/découplé.
denominator = 0.5
coupled_adaptive = theta_t - eta * (g_t + lam_wd * theta_t) / denominator
decoupled_adaptive = (
    (1.0 - eta * lam_wd) * theta_t - eta * g_t / denominator
)
np.testing.assert_allclose(coupled_adaptive, 1.86)
np.testing.assert_allclose(decoupled_adaptive, 1.90)
assert not np.isclose(coupled_adaptive, decoupled_adaptive)

# Early stopping : meilleure époque 2; patience de deux époques -> arrêt après 4.
validation_loss = np.array([0.61, 0.44, 0.47, 0.53])
best_epoch = int(np.argmin(validation_loss)) + 1
patience = 2
stop_epoch = best_epoch + patience
assert best_epoch == 2
assert stop_epoch == 4

print("lambda somme N/m:", N * lam, batch_size * lam)
print("L2 value/penalty/gradient:", omega2, penalty2, gradient2)
print("L1 value/penalty:", omega1, penalty1)
print("MAP lambda Gaussian/Laplace:", 1/(50*4.0), 1/(50*0.5))
print("dropout mean empirical/exact:", mean_empirical, mean_exact)
print("dropout variance empirical/exact:", variance_empirical, variance_exact)
print("SGD coupled/decay, adaptive coupled/decay:",
      sgd_l2, sgd_decay, coupled_adaptive, decoupled_adaptive)
print("best/stop epoch:", best_epoch, stop_epoch)
