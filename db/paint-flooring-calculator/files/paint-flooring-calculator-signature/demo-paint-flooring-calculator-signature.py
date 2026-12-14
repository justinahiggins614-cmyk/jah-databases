"""Demo program for the Paint Calculator + Flooring Calculator Mix Database (paint-flooring-calculator-signature).
Run: python3 demo-paint-flooring-calculator-signature.py
The calculator computes from the numbers given.
"""
# paint-flooring-calculator-signature record 1: What A Paint Calculator + Flooring Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
area = 400
coats = 2
coverage = 350
paint_gallons = area * coats / coverage
flooring_boxes = area / 20
painted_area = area * coats
print(f"Worked example: area {area} square feet, coats {coats} and coverage {coverage} square feet per gallon — paint {fmt(paint_gallons)} gallons, flooring {fmt(flooring_boxes)} boxes, painted area {fmt(painted_area)} square feet.")
print(f"Equation: paint in gallons = {area} x {coats} / {coverage} = {fmt(paint_gallons)}.")
