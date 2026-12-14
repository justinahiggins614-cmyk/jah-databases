"""Demo program for the Sod Calculator Database (sod-calculator-signature).
Run: python3 demo-sod-calculator-signature.py
The calculator computes from the numbers given.
"""
# sod-calculator-signature record 1: What A Sod Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 20
width = 30
roll = 10
area = length * width
sqyd = area / 9
rolls = math.ceil(area / roll)
print(f"Worked example: length {length} feet, width {width} feet and roll area {roll} square feet — area {fmt(area)} square feet, area {fmt(sqyd)} square yards, {fmt(rolls)} rolls needed.")
print(f"Equation: rolls = {fmt(area)} / {roll} rounded up = {fmt(rolls)}.")
