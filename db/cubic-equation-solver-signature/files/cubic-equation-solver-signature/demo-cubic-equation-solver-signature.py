"""Demo program for the Cubic Equation Solver Database (cubic-equation-solver-signature).
Run: python3 demo-cubic-equation-solver-signature.py
"""
from fractions import Fraction
coeffs = [1, -6, 11, -6]
def value(x):
    return coeffs[0] * x ** 3 + coeffs[1] * x ** 2 + coeffs[2] * x + coeffs[3]
roots = []
for cand in range(-1000, 1001):
    if value(cand) == 0:
        roots.append(cand)
print(f"x^3 - 6x^2 + 11x - 6 = 0 gives x = " + ", ".join(str(r) for r in roots))
for x in roots:
    print(f"x = {x}: the polynomial is {value(x)}")

