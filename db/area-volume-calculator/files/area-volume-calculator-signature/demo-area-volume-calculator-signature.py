"""Demo program for the Area Calculator + Volume Calculator Mix Database (area-volume-calculator-signature).
Run: python3 demo-area-volume-calculator-signature.py
The calculator computes from the numbers given.
"""
# area-volume-calculator-signature record 1: What An Area Calculator + Volume Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 5
width = 4
height = 3
area = length * width
volume = length * width * height
perimeter = 2 * (length + width)
surface_area = 2 * (length * width + length * height + width * height)
print(f"Worked example: length {length} metres, width {width} metres and height {height} metres — area {fmt(area)}, volume {fmt(volume)}, perimeter {fmt(perimeter)}, surface area {fmt(surface_area)}.")
print(f"Equation: volume = {length} x {width} x {height} = {fmt(volume)}.")
