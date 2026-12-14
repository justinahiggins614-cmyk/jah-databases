"""Demo program for the Slope Calculator Database (slope-calculator-signature).
Run: python3 demo-slope-calculator-signature.py
The calculator computes from the numbers given.
"""
# slope-calculator-signature record 1: What A Slope Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
x1 = 0
y1 = 0
x2 = 4
y2 = 2
slope = (y2 - y1) / (x2 - x1)
dx = x2 - x1
dy = y2 - y1
print(f"Worked example: points ({x1}, {y1}) and ({x2}, {y2}) — slope {fmt(slope)}, run {fmt(dx)}, rise {fmt(dy)}.")
print(f"Equation: slope = ({y2} - {y1}) / ({x2} - {x1}) = {fmt(slope)}.")
