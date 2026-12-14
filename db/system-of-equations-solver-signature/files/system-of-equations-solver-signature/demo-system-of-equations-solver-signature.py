"""Demo program for the System of Equations Solver Database (system-of-equations-solver-signature).
Run: python3 demo-system-of-equations-solver-signature.py
"""
from fractions import Fraction
a1, b1, c1 = 2, 3, 7
a2, b2, c2 = 1, -1, 1
det = a1 * b2 - a2 * b1
print(f"The determinant is {det}")
if det == 0:
    if a1 * b2 == a2 * b1 and a1 * c2 == a2 * c1 and b1 * c2 == b2 * c1:
        print(f"{a1}x + {b1}y = {c1}; {a2}x + {b2}y = {c2} gives infinitely many solutions: every point on the line works")
    else:
        print(f"{a1}x + {b1}y = {c1}; {a2}x + {b2}y = {c2} has no solution: the lines are parallel")
else:
    x = Fraction(c1 * b2 - c2 * b1, det)
    y = Fraction(a1 * c2 - a2 * c1, det)
    print(f"{a1}x + {b1}y = {c1}; {a2}x + {b2}y = {c2} gives x = {x}, y = {y}")
    print(f"Check: {a1} times {x} plus {b1} times {y} is {a1 * x + b1 * y}; {a2} times {x} plus {b2} times {y} is {a2 * x + b2 * y}")

