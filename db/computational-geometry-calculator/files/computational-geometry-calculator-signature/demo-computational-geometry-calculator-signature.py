"""Demo program for the Computational Geometry Calculator Database (computational-geometry-calculator-signature).
Run: python3 demo-computational-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-geometry-calculator-signature record 1: What A Computational Geometry Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
x1 = 1
y1 = 1
x2 = 5
y2 = 1
x3 = 1
y3 = 4
area = abs(x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2)) / 2
perimeter = math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2) + math.sqrt((x3 - x2) ** 2 + (y3 - y2) ** 2) + math.sqrt((x1 - x3) ** 2 + (y1 - y3) ** 2)
centroid_x = (x1 + x2 + x3) / 3
centroid_y = (y1 + y2 + y3) / 3
print(f"Worked example: triangle of points ({x1}, {y1}), ({x2}, {y2}), and ({x3}, {y3}) — area {fmt(area)}, perimeter {fmt(perimeter)}, centroid x {fmt(centroid_x)}, centroid y {fmt(centroid_y)}.")
print(f"Equation: area = shoelace of ({x1}, {y1}), ({x2}, {y2}), ({x3}, {y3}) = {fmt(area)}.")
