"""Demo program for the Room Size Calculator Database (room-size-calculator-signature).
Run: python3 demo-room-size-calculator-signature.py
The calculator computes from the numbers given.
"""
# room-size-calculator-signature record 1: What A Room Size Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 12
width = 10
area = length * width
perimeter = 2 * (length + width)
area_sqm = area * 0.092903
print(f"Worked example: length {length} and width {width} — area {fmt(area)} square feet, perimeter {fmt(perimeter)} feet, area {fmt(area_sqm)} square metres.")
print(f"Equation: area = {length} x {width} = {fmt(area)}.")
