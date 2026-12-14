"""Demo program for the Length Converter + Area Converter Mix Database (length-area-calculator-signature).
Run: python3 demo-length-area-calculator-signature.py
The calculator computes from the numbers given.
"""
# length-area-calculator-signature record 1: What A Length Converter + Area Converter Mix Is
import math
import datetime
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length_m = 2
width_m = 3
length_ft = length_m * 3.28084
width_ft = width_m * 3.28084
area_sqm = length_m * width_m
area_sqft = area_sqm * 10.7639
print(f"Worked example: length {length_m} metres and width {width_m} metres — length {fmt(length_ft)} feet, width {fmt(width_ft)} feet, area {fmt(area_sqm)} square metres, area {fmt(area_sqft)} square feet.")
print(f"Equation: area in square feet = {length_m} x {width_m} x 10.7639 = {fmt(area_sqft)}.")
