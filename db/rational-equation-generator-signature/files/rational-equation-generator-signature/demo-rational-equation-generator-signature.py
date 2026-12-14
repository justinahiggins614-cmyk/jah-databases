"""Rational Equation Generator — demo program (rational-equation-generator-signature).
Run: python3 demo-rational-equation-generator-signature.py
"""
from fractions import Fraction
a, b, c = 2, 3, 2
x = Fraction(c*b - a, 1 - c)
print(f"x = {x}")
