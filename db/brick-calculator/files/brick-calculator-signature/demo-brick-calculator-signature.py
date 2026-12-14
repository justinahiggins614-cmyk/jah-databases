"""Demo program for the Brick Calculator Database (brick-calculator-signature).
Run: python3 demo-brick-calculator-signature.py
The calculator computes from the numbers given.
"""
# brick-calculator-signature record 1: What A Brick Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 10
width = 8
area = length * width
bricks = area * 6.5
bricks_with_waste = math.ceil(bricks + bricks / 10.0)
print(f"Worked example: length {length} feet and width {width} feet — area {fmt(area)} square feet, bricks {fmt(bricks)}, bricks with waste {fmt(bricks_with_waste)}.")
print(f"Equation: bricks = {fmt(area)} x 6.5 = {fmt(bricks)}.")
