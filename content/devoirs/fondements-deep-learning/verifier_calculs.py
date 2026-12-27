"""Vérifie les calculs numériques du devoir Fondements du Deep Learning."""
import math
import numpy as np

x = np.array([1.0, -1.0])
w1 = np.array([[1.0, 2.0], [-1.0, 1.0]])
b1 = np.array([2.0, 3.0])
w2 = np.array([[2.0, -1.0]])
b2 = np.array([0.5])
y = np.array([1.0])
z1 = w1 @ x + b1
a1 = np.maximum(z1, 0.0)
prediction = w2 @ a1 + b2
loss = 0.5 * float(np.sum((prediction - y) ** 2))
delta2 = prediction - y
delta1 = (w2.T @ delta2) * (z1 > 0.0)
gw1 = delta1[:, None] @ x[None, :]
gw2 = delta2[:, None] @ a1[None, :]
gb1 = delta1.copy()
gb2 = delta2.copy()
gx = w1.T @ delta1
np.testing.assert_allclose(z1, [1.0, 1.0])
np.testing.assert_allclose(a1, [1.0, 1.0])
np.testing.assert_allclose(prediction, [1.5])
np.testing.assert_allclose(loss, 0.125)
np.testing.assert_allclose(gw1, [[1.0, -1.0], [-0.5, 0.5]])
np.testing.assert_allclose(gw2, [[0.5, 0.5]])
np.testing.assert_allclose(gb1, [1.0, -0.5])
np.testing.assert_allclose(gb2, [0.5])
assert gw1.shape == (2, 2)
assert gw2.shape == (1, 2)
assert gb1.shape == (2,)
assert gb2.shape == (1,)
np.testing.assert_allclose(gx, [1.5, 1.5])

# ReLU spline for x^2 on four equal intervals in [-1, 1].
grid = np.linspace(-1.0, 1.0, 5)
f = grid**2
h = grid[1] - grid[0]
slopes = np.diff(f) / h
knots = grid[1:-1]
weights = np.diff(slopes)
def relu_spline(values):
    values = np.asarray(values, dtype=float)
    result = f[0] + slopes[0] * np.maximum(values - grid[0], 0.0)
    for weight, knot in zip(weights, knots):
        result += weight * np.maximum(values - knot, 0.0)
    return result

assert np.allclose(slopes, [-1.5, -0.5, 0.5, 1.5])
assert np.allclose(weights, [1.0, 1.0, 1.0])
midpoints = (grid[:-1] + grid[1:]) / 2.0
error = np.abs(relu_spline(midpoints) - midpoints**2)
np.testing.assert_allclose(error, np.full(4, h**2 / 4.0), atol=1e-14)
np.testing.assert_allclose(relu_spline(grid), f, atol=1e-14)

# Local activation checks used in part II.
assert np.isclose(max(0.1 * -2.0, -2.0), -0.2)
assert np.isclose(3.0 * 0.1, 0.3)
phi_zero = 0.5 * (1.0 + math.erf(0.0 / math.sqrt(2.0)))
gelu_zero = 0.0 * phi_zero
gelu_prime_zero = phi_zero + 0.0 / math.sqrt(2.0 * math.pi)
assert np.isclose(gelu_zero, 0.0)
assert np.isclose(gelu_prime_zero, 0.5)
print(f"sortie={prediction[0]:.1f}; perte={loss:.3f}; erreur interpolation={error[0]:.4f}; gradients de poids et biais vérifiés")
