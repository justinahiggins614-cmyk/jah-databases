"""Demo program for the Regular Polygon Calculator Database (regular-polygon-calculator-signature).
Run: python3 demo-regular-polygon-calculator-signature.py
The calculator computes from the numbers given.
"""
# regular-polygon-calculator-signature record 1: What A Regular Polygon Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
n = 6
s = 2
perimeter = n * s
area = n * s * s / (4 * math.tan(math.pi / n))
angle = (n - 2) * 180 / n
print(f"Worked example: sides {n} and side length {s} — perimeter {fmt(perimeter)}, area {fmt(area)}, interior angle {fmt(angle)} degrees.")
print(f"Equation: area = {n} x {s}^2 / (4 x tan(pi / {n})) = {fmt(area)}.")
