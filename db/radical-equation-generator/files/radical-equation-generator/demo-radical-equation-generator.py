"""Radical Equation Generator — demo program (radical-equation-generator).
Run: python3 demo-radical-equation-generator.py
"""
from fractions import Fraction
a, b, c = 2, 1, 3
x = Fraction(c*c - b, a)
print(f"x = {x}")
