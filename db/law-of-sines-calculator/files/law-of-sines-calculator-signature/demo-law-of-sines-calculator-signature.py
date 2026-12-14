"""Demo program for the Law of Sines Calculator Database (law-of-sines-calculator-signature).
Run: python3 demo-law-of-sines-calculator-signature.py
The calculator computes from the numbers given.
"""
# law-of-sines-calculator-signature record 1: What A Law of Sines Calculator Is
import math
import statistics
def fmt(v):
    if isinstance(v, list):
        return ", ".join(fmt(x) for x in v)
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 8
b = 5
A = 30
angle_b = math.degrees(math.asin(b * math.sin(math.radians(A)) / a))
angle_c = 180 - A - angle_b
side_c = a * math.sin(math.radians(angle_c)) / math.sin(math.radians(A))
print(f"Worked example: sides {a} and {b} with angle A {A} degrees — angle B {fmt(angle_b)} degrees, angle C {fmt(angle_c)} degrees, side c {fmt(side_c)}.")
print(f"Equation: side c = {a} x sin({fmt(angle_c)} degrees) / sin({A} degrees) = {fmt(side_c)}.")
