"""Demo program for the Flooring Calculator Database (flooring-calculator).
Run: python3 demo-flooring-calculator.py
The calculator computes from the numbers given.
"""
# flooring-calculator record 1: A Flooring Calculator That Computes
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 12
width = 15
area = length * width
boxes = math.ceil(area / 20)
boxes_with_waste = math.ceil(area / 20 + (area / 20) / 10.0)
print(f"Worked example: length {length} feet and width {width} feet — area {fmt(area)} square feet, boxes {fmt(boxes)}, boxes with waste {fmt(boxes_with_waste)}.")
print(f"Equation: boxes = {fmt(area)} / 20 = {fmt(boxes)}.")
