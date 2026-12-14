"""Demo program for the Unit Circle Calculator Database (unit-circle-calculator-signature).
Run: python3 demo-unit-circle-calculator-signature.py
The calculator computes from the numbers given.
"""
# unit-circle-calculator-signature record 1: What A Unit Circle Calculator Is
import math
import statistics
def fmt(v):
    if isinstance(v, list):
        return ", ".join(fmt(x) for x in v)
    return f"{v:.5f}" if isinstance(v, float) else str(v)
angle = 30
radians = math.radians(angle)
x = math.cos(radians)
y = math.sin(radians)
tangent = math.tan(radians)
quadrant = int((angle % 360) // 90) + 1
print(f"Worked example: angle {angle} degrees — x coordinate {fmt(x)}, y coordinate {fmt(y)}, tangent {fmt(tangent)}, angle in radians {fmt(radians)}, quadrant {fmt(quadrant)}.")
print(f"Equation: point = (cos({angle} degrees), sin({angle} degrees)) = ({fmt(x)}, {fmt(y)}).")
