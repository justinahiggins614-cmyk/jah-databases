"""Demo program for the Rational Equation Solver Database (rational-equation-solver-signature).
Run: python3 demo-rational-equation-solver-signature.py
"""
def _f(v):
    r = round(v, 6)
    return str(int(r)) if r == int(r) else f"{r:.6f}".rstrip("0").rstrip(".")
a, b, c, d, e = 1, 1, 1, -1, 2
x = (e * d - b) / (a - e * c)
print(f"(x + 1)/(x - 1) = {e} gives x = {_f(x)}; denominator at x is {_f(c * x + d)}")
