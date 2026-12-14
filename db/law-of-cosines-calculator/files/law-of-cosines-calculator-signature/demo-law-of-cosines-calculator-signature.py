"""Demo program for the Law of Cosines Calculator Database (law-of-cosines-calculator-signature).
Run: python3 demo-law-of-cosines-calculator-signature.py
The calculator computes from the numbers given.
"""
# law-of-cosines-calculator-signature record 1: What A Law of Cosines Calculator Is
import math
import statistics
def fmt(v):
    if isinstance(v, list):
        return ", ".join(fmt(x) for x in v)
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 5
b = 6
C = 60
side_c = math.sqrt(a * a + b * b - 2 * a * b * math.cos(math.radians(C)))
angle_a = math.degrees(math.acos(max(-1, min(1, (b * b + side_c * side_c - a * a) / (2 * b * side_c)))))
angle_b = 180 - angle_a - C
print(f"Worked example: sides {a} and {b} with included angle C {C} degrees — side c {fmt(side_c)}, angle A {fmt(angle_a)} degrees, angle B {fmt(angle_b)} degrees.")
print(f"Equation: side c = sqrt({a} squared + {b} squared - two times {a} times {b} times cos({C} degrees)) = {fmt(side_c)}.")
