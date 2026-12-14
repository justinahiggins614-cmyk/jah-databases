"""Demo program for the Angle Calculator Database (angle-calculator-signature).
Run: python3 demo-angle-calculator-signature.py
The calculator computes from the numbers given.
"""
# angle-calculator-signature record 1: What An Angle Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
x1 = 1
y1 = 0
x2 = 1
y2 = 1
angle = math.degrees(math.acos(max(-1, min(1, (x1 * x2 + y1 * y2) / (math.hypot(x1, y1) * math.hypot(x2, y2))))))
cosine = (x1 * x2 + y1 * y2) / (math.hypot(x1, y1) * math.hypot(x2, y2))
dot = x1 * x2 + y1 * y2
print(f"Worked example: arrows ({x1}, {y1}) and ({x2}, {y2}) — angle {fmt(angle)} degrees, cosine {fmt(cosine)}, dot product {fmt(dot)}.")
print(f"Equation: angle = acos(dot / (|a| x |b|)) = {fmt(angle)} degrees.")
