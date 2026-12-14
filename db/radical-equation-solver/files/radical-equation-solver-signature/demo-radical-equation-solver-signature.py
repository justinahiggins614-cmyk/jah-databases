"""Demo program for the Radical Equation Solver Database (radical-equation-solver-signature).
Run: python3 demo-radical-equation-solver-signature.py
"""
def _f(v):
    r = round(v, 6)
    return str(int(r)) if r == int(r) else f"{r:.6f}".rstrip("0").rstrip(".")
lin = "2x + 3"
a, b, c = 2, 3, 5
x = (c * c - b) / a
print(f"sqrt({lin}) = {c} gives x = {_f(x)}")
