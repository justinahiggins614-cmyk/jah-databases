"""Demo program for the Grout Calculator Database (grout-calculator-signature).
Run: python3 demo-grout-calculator-signature.py
The calculator computes from the numbers given.
"""
# grout-calculator-signature record 1: What A Grout Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 10
width = 10
area = length * width
grout_lbs = area * 0.25
bags = math.ceil(grout_lbs / 25)
print(f"Worked example: length {length} feet and width {width} feet — area {fmt(area)} square feet, grout {fmt(grout_lbs)} pounds, bags {fmt(bags)}.")
print(f"Equation: grout = {fmt(area)} x 0.25 = {fmt(grout_lbs)}.")
