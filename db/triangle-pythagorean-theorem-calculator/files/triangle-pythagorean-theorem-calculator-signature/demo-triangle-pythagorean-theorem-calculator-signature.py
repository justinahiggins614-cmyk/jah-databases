"""Demo program for the Triangle Calculator + Pythagorean Theorem Calculator Mix Database (triangle-pythagorean-theorem-calculator-signature).
Run: python3 demo-triangle-pythagorean-theorem-calculator-signature.py
The calculator computes from the numbers given.
"""
# triangle-pythagorean-theorem-calculator-signature record 1: What A Triangle Calculator + Pythagorean Theorem Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 3
b = 4
hypotenuse = math.sqrt(a * a + b * b)
area = a * b / 2
perimeter = a + b + hypotenuse
angle_deg = math.degrees(math.atan2(b, a))
print(f"Worked example: first leg {a} metres and second leg {b} metres — hypotenuse {fmt(hypotenuse)}, area {fmt(area)}, perimeter {fmt(perimeter)}, angle {fmt(angle_deg)} degrees.")
print(f"Equation: hypotenuse = square root of {a}^2 + {b}^2 = {fmt(hypotenuse)}.")
