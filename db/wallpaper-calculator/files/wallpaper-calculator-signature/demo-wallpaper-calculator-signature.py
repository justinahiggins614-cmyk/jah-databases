"""Demo program for the Wallpaper Calculator Database (wallpaper-calculator-signature).
Run: python3 demo-wallpaper-calculator-signature.py
The calculator computes from the numbers given.
"""
# wallpaper-calculator-signature record 1: What A Wallpaper Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 12
width = 8
area = length * width
rolls = math.ceil(area / 56)
rolls_with_waste = math.ceil(area / 56 + (area / 56) / 10.0)
print(f"Worked example: wall length {length} feet and wall height {width} feet — area {fmt(area)} square feet, rolls {fmt(rolls)}, rolls with waste {fmt(rolls_with_waste)}.")
print(f"Equation: rolls = {fmt(area)} / 56 = {fmt(rolls)}.")
