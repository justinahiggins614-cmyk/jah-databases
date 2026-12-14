"""Radical Equation Generator — demo program (radical-equation-generator-signature).
Run: python3 demo-radical-equation-generator-signature.py
"""
from fractions import Fraction
a, b, c = 2, 1, 3
x = Fraction(c*c - b, a)
print(f"x = {x}")
