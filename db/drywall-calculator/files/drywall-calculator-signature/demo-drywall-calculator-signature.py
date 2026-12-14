"""Demo program for the Drywall Calculator Database (drywall-calculator-signature).
Run: python3 demo-drywall-calculator-signature.py
The calculator computes from the numbers given.
"""
# drywall-calculator-signature record 1: What A Drywall Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 12
width = 8
area = length * width
sheets = math.ceil(area / 32)
sheets_with_waste = math.ceil(area / 32 + (area / 32) / 10.0)
print(f"Worked example: length {length} feet and width {width} feet — area {fmt(area)} square feet, sheets {fmt(sheets)}, sheets with waste {fmt(sheets_with_waste)}.")
print(f"Equation: sheets = {fmt(area)} / 32 = {fmt(sheets)}.")
