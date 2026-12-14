"""Demo program for the Midpoint Calculator Database (midpoint-calculator-signature).
Run: python3 demo-midpoint-calculator-signature.py
The calculator computes from the numbers given.
"""
# midpoint-calculator-signature record 1: What A Midpoint Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
x1 = 0
y1 = 0
x2 = 4
y2 = 6
mx = (x1 + x2) / 2
my = (y1 + y2) / 2
distance = math.hypot(x2 - x1, y2 - y1)
print(f"Worked example: points ({x1}, {y1}) and ({x2}, {y2}) — midpoint x {fmt(mx)}, midpoint y {fmt(my)}, distance {fmt(distance)}.")
print(f"Equation: midpoint x = ({x1} + {x2}) / 2 = {fmt(mx)}.")
