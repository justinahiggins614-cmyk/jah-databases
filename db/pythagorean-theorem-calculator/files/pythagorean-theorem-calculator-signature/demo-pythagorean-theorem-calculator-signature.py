"""Demo program for the Pythagorean Theorem Calculator Database (pythagorean-theorem-calculator-signature).
Run: python3 demo-pythagorean-theorem-calculator-signature.py
The calculator computes from the numbers given.
"""
# pythagorean-theorem-calculator-signature record 1: What A Pythagorean Theorem Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 3
b = 4
hypotenuse = math.hypot(a, b)
area = a * b / 2
perimeter = a + b + hypotenuse
print(f"Worked example: legs {a} and {b} — hypotenuse {fmt(hypotenuse)}, area {fmt(area)}, perimeter {fmt(perimeter)}.")
print(f"Equation: hypotenuse = sqrt({a}^2 + {b}^2) = {fmt(hypotenuse)}.")
