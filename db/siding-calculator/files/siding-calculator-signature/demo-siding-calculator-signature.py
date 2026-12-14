"""Demo program for the Siding Calculator Database (siding-calculator-signature).
Run: python3 demo-siding-calculator-signature.py
The calculator computes from the numbers given.
"""
# siding-calculator-signature record 1: What A Siding Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 40
height = 10
area = length * height
squares = area / 100.0
area_waste = area * 1.1
print(f"Worked example: length {length} and height {height} — area {fmt(area)} square feet, squares {fmt(squares)}, area with waste {fmt(area_waste)} square feet.")
print(f"Equation: squares = {length} x {height} / 100 = {fmt(squares)}.")
