"""Demo program for the Land Area Calculator Database (land-area-calculator-signature).
Run: python3 demo-land-area-calculator-signature.py
The calculator computes from the numbers given.
"""
# land-area-calculator-signature record 25: What A Land Area Calculator Is — Worked
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: area = length x width (square metres); acres = square metres / 4046.86. One acre is 4046.86 square metres.")
length_m = 100
width_m = 50
area_m2 = length_m * width_m
area_acres = area_m2 / 4046.86
print(f"Worked example: length {length_m} and width {width_m} — area {fmt(area_m2)}, area in acres {fmt(area_acres)}.")
print(f"Equation: area = {length_m} x {width_m} = {fmt(area_m2)}.")
