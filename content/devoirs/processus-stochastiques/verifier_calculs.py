"""Recalcule les résultats analytiques et le Monte-Carlo du devoir."""
import numpy as np

P = np.array([[3 / 4, 1 / 4], [1 / 3, 2 / 3]], dtype=float)
P2 = P @ P
P3 = P2 @ P
np.testing.assert_allclose(P2, [[31 / 48, 17 / 48], [17 / 36, 19 / 36]])
np.testing.assert_allclose(P3[0], [347 / 576, 229 / 576])
pi = np.array([4 / 7, 3 / 7])
np.testing.assert_allclose(pi @ P, pi)
np.testing.assert_allclose(P3[0].sum(), 1.0)

# Loi analytique de la diffusion affine au temps T=2.
mean_theory = 2.0 + 0.3 * 2.0
variance_theory = 1.5**2 * 2.0
probability_theory = 0.8898351234511579
np.testing.assert_allclose(mean_theory, 2.6)
np.testing.assert_allclose(variance_theory, 4.5)

# Simulation des lois jointes aux temps s et T par incréments indépendants.
rng = np.random.default_rng(2026)
n = 50_000
s, T = 0.4, 2.0
z1 = rng.standard_normal(n)
z2 = rng.standard_normal(n)
B_s = np.sqrt(s) * z1
B_T = B_s + np.sqrt(T - s) * z2
X_T = 2.0 + 0.3 * T + 1.5 * B_T
cov_hat = np.cov(B_s, B_T, ddof=1)[0, 1]
mean_hat = np.mean(X_T)
var_hat = np.var(X_T, ddof=1)
prob_hat = np.mean(X_T > 0.0)
assert abs(cov_hat - s) < 0.02
assert abs(mean_hat - mean_theory) < 0.05
assert abs(var_hat - variance_theory) < 0.12
assert abs(prob_hat - probability_theory) < 0.015

print("P² =", P2)
print("P³, départ A =", P3[0])
print("Monte-Carlo covariance, moyenne, variance, P(X₂>0) =",
      cov_hat, mean_hat, var_hat, prob_hat)
print("All stochastic-process assignment assertions passed.")
