"""Demo program for the Right Triangle Calculator Database (right-triangle-calculator-signature).
Run: python3 demo-right-triangle-calculator-signature.py
The calculator computes from the numbers given.
"""
# right-triangle-calculator-signature record 1: What A Right Triangle Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 3
b = 4
hypotenuse = math.hypot(a, b)
area = a * b / 2
perimeter = a + b + hypotenuse
angle_a = math.degrees(math.atan2(a, b))
angle_b = math.degrees(math.atan2(b, a))
print(f"Worked example: legs {a} and {b} — hypotenuse {fmt(hypotenuse)}, area {fmt(area)}, perimeter {fmt(perimeter)}, angle A {fmt(angle_a)} degrees, angle B {fmt(angle_b)} degrees.")
print(f"Equation: hypotenuse = sqrt({a}^2 + {b}^2) = {fmt(hypotenuse)}.")
