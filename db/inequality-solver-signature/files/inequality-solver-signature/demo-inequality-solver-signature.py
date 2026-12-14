"""Demo program for the Inequality Solver Database (inequality-solver-signature).
Run: python3 demo-inequality-solver-signature.py
"""
from fractions import Fraction
a, b, c, op = 3, 5, 14, '<'
k = Fraction(c - b, a)
flip = {" <": ">", "<=": ">=", ">": "<", ">=": "<="}[op] if a < 0 else op
print(f"{a}x + {b} {op} {c} gives x {flip} {k}")
test = k - 1 if flip in ("<", "<=") else k + 1
print(f"Check: x = {test} gives {a} times {test} plus {b} is {a * test + b}")

