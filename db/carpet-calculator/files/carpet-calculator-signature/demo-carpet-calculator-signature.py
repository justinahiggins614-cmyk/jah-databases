"""Demo program for the Carpet Calculator Database (carpet-calculator-signature).
Run: python3 demo-carpet-calculator-signature.py
The calculator computes from the numbers given.
"""
# carpet-calculator-signature record 1: What A Carpet Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 12
width = 10
area = length * width
sqyd = area / 9
sqyd_with_waste = math.ceil(sqyd + sqyd / 10.0)
print(f"Worked example: length {length} feet and width {width} feet — area {fmt(area)} square feet, square yards {fmt(sqyd)}, square yards with waste {fmt(sqyd_with_waste)}.")
print(f"Equation: square yards = {fmt(area)} / 9 = {fmt(sqyd)}.")
