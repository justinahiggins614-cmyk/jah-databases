y0, k, T, n = 10.0, 0.5, 2.0, 20
import math
h = T / n
y = y0
for i in range(n):
    y = y - h * k * y
exact = y0 * math.exp(-k * T)
err = abs(y - exact)
bound = err + abs(exact) * 2**-52
print(f'euler = {y:.6f}, exact = {exact:.6f}, error = {err:.6f}, error_bound = {bound:.6f}')

