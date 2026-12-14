"""Demo program for the Countertop Calculator Database (countertop-calculator-signature).
Run: python3 demo-countertop-calculator-signature.py
The calculator computes from the numbers given.
"""
# countertop-calculator-signature record 1: What A Countertop Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 72
width = 25
area_in = length * width
area_ft = area_in / 144
perimeter = 2 * length + 2 * width
print(f"Worked example: length {length} inches and width {width} inches — area {fmt(area_in)} square inches, area {fmt(area_ft)} square feet, perimeter {fmt(perimeter)} inches.")
print(f"Equation: area = {length} x {width} = {fmt(area_in)} square inches.")
