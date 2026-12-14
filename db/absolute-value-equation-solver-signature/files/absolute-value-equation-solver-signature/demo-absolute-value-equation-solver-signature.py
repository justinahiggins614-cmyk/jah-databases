"""Demo program for the Absolute Value Equation Solver Database (absolute-value-equation-solver-signature).
Run: python3 demo-absolute-value-equation-solver-signature.py
"""
def _f(v):
    r = round(v, 6)
    return str(int(r)) if r == int(r) else f"{r:.6f}".rstrip("0").rstrip(".")
lin = "x - 3"
a, b, c = 1, -3, 5
x1 = (c - b) / a
x2 = (-c - b) / a
print(f"|{lin}| = {c} gives x = {_f(x1)} or x = {_f(x2)}")
