"""Demo program for the Logarithmic Equation Solver Database (logarithmic-equation-solver-signature).
Run: python3 demo-logarithmic-equation-solver-signature.py
"""
def _f(v):
    r = round(v, 6)
    return str(int(r)) if r == int(r) else f"{r:.6f}".rstrip("0").rstrip(".")
lin = "x"
a, b, c, d = 1, 2, 0, 3
x = (b ** d - c) / a
print(f"log{b}({lin}) = {d} gives x = {_f(x)}")
