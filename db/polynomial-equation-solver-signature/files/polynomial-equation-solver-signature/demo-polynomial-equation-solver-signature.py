"""Demo program for the Polynomial Equation Solver Database (polynomial-equation-solver-signature).
Run: python3 demo-polynomial-equation-solver-signature.py
"""
from fractions import Fraction
coeffs = [1, -10, 35, -50, 24]
def value(x):
    total = 0
    for c in coeffs:
        total = total * x + c
    return total
roots = []
for cand in range(-1000, 1001):
    if value(cand) == 0:
        roots.append(cand)
if roots:
    print(f"x^4 - 10x^3 + 35x^2 - 50x + 24 = 0 gives x = " + ", ".join(str(r) for r in roots))
    for x in roots:
        print(f"x = {x}: the polynomial is {value(x)}")
else:
    print(f"x^4 - 10x^3 + 35x^2 - 50x + 24 = 0 has no real roots")

