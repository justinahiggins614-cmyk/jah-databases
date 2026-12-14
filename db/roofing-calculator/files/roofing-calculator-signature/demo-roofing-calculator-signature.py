"""Demo program for the Roofing Calculator Database (roofing-calculator-signature).
Run: python3 demo-roofing-calculator-signature.py
The calculator computes from the numbers given.
"""
# roofing-calculator-signature record 1: What A Roofing Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 30
width = 20
area = length * width
squares = area / 100
bundles = math.ceil(squares * 3)
print(f"Worked example: length {length} feet and width {width} feet — area {fmt(area)} square feet, squares {fmt(squares)}, bundles {fmt(bundles)}.")
print(f"Equation: squares = {fmt(area)} / 100 = {fmt(squares)}.")
