"""Demo program for the Diophantine Equation Solver Database (diophantine-equation-solver-signature).
Run: python3 demo-diophantine-equation-solver-signature.py
"""
a, b, c = 3, 5, 11
x, y = 2, 1
print(f"{a}*{x} + {b}*{y} = {a * x + b * y}, so x = {x}, y = {y} solves {a}x + {b}y = {c}")
print(f"Every answer: x = 2 + 5t, y = 1 - 3t")
