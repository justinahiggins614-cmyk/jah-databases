"""Demo program for the Insulation Calculator Database (insulation-calculator-signature).
Run: python3 demo-insulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# insulation-calculator-signature record 1: What An Insulation Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 20
width = 10
area = length * width
rolls = math.ceil(area / 40)
rolls_with_waste = math.ceil(area / 40 + (area / 40) / 10.0)
print(f"Worked example: length {length} feet and width {width} feet — area {fmt(area)} square feet, rolls {fmt(rolls)}, rolls with waste {fmt(rolls_with_waste)}.")
print(f"Equation: rolls = {fmt(area)} / 40 = {fmt(rolls)}.")
