"""Demo program for the Exponential Equation Solver Database (exponential-equation-solver-signature).
Run: python3 demo-exponential-equation-solver-signature.py
"""
import math
def _f(v):
    r = round(v, 6)
    return str(int(r)) if r == int(r) else f"{r:.6f}".rstrip("0").rstrip(".")
lin = "x"
a, b, c, d = 2, 1, 0, 8
k = math.log(d) / math.log(a)
x = (k - c) / b
print(f"{a}^({lin}) = {d} gives x = {_f(x)}")
