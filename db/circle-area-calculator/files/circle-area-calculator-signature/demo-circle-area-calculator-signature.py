"""Demo program for the Circle Calculator + Area Calculator Mix Database (circle-area-calculator-signature).
Run: python3 demo-circle-area-calculator-signature.py
The calculator computes from the numbers given.
"""
# circle-area-calculator-signature record 1: What A Circle Calculator + Area Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
r = 5
diameter = 2 * r
circumference = 2 * math.pi * r
area = math.pi * r * r
inscribed_square_area = 2 * r * r
print(f"Worked example: radius {r} — diameter {fmt(diameter)}, circumference {fmt(circumference)}, area {fmt(area)}, inscribed square area {fmt(inscribed_square_area)}.")
print(f"Equation: area = pi x {r}^2 = {fmt(area)}.")
