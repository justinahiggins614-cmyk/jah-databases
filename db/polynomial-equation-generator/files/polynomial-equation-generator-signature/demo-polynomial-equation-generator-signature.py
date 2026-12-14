"""Polynomial Equation Generator — demo program (polynomial-equation-generator-signature).
Run: python3 demo-polynomial-equation-generator-signature.py
"""
coeffs, x = [1, 0, -4], 3
v = 0
for cf in coeffs:
    v = v * x + cf
print(f"P({x}) = {v}")
