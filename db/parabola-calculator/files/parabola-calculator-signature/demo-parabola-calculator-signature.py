"""Demo program for the Parabola Calculator Database (parabola-calculator-signature).
Run: python3 demo-parabola-calculator-signature.py
The calculator computes from the numbers given.
"""
# parabola-calculator-signature record 1: What A Parabola Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
p = 1
h = 0
k = 0
focal_length = p
focus_y = k + p
directrix_y = k - p
latus_rectum = 4 * p
print(f"Worked example: focal length {p} and vertex ({h}, {k}) — focal length {fmt(focal_length)}, focus height {fmt(focus_y)}, directrix height {fmt(directrix_y)}, latus rectum {fmt(latus_rectum)}.")
print(f"Equation: latus rectum = 4 x {p} = {fmt(latus_rectum)}.")
