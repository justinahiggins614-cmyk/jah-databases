"""Demo program for the Retaining Wall Calculator Database (retaining-wall-calculator-signature).
Run: python3 demo-retaining-wall-calculator-signature.py
The calculator computes from the numbers given.
"""
# retaining-wall-calculator-signature record 1: What A Retaining Wall Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 20
height = 3
block = 0.5
area = length * height
blocks = math.ceil(area / block)
courses = height * 2
print(f"Worked example: length {length} feet, height {height} feet and block area {block} square feet — wall area {fmt(area)} square feet, {fmt(blocks)} blocks needed, {fmt(courses)} courses.")
print(f"Equation: blocks = {fmt(area)} / {block} rounded up = {fmt(blocks)}.")
