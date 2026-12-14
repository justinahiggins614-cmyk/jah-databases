"""Demo program for the Linear Equation Solver Database (linear-equation-solver).
Run: python3 demo-linear-equation-solver.py
"""
from fractions import Fraction
a, b, c = 3, 5, 14
x = Fraction(c - b, a)
print(f"{a}x + {b} = {c} gives x = {x}")
print(f"Check: {a} times {x} plus {b} is {a * x + b}")

