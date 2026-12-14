"""Polynomial Equation Generator — demo program (polynomial-equation-generator).
Run: python3 demo-polynomial-equation-generator.py
"""
coeffs, x = [1, 0, -4], 3
v = 0
for cf in coeffs:
    v = v * x + cf
print(f"P({x}) = {v}")
