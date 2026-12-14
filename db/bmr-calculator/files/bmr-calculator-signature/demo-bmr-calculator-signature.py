"""Demo program for the BMR Calculator Database (bmr-calculator-signature).
Run: python3 demo-bmr-calculator-signature.py
The calculator computes from the numbers given.
"""
# bmr-calculator-signature record 1: What A BMR Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight = 70
height_cm = 175
age = 30
bmr = 10 * weight + 6.25 * height_cm - 5 * age + 5
per_hour = bmr / 24
weekly = bmr * 7
print(f"Worked example: weight {weight}, height {height_cm} and age {age} — BMR {fmt(bmr)}, BMR per hour {fmt(per_hour)}, weekly BMR {fmt(weekly)}.")
print(f"Equation: BMR = 10 x weight + 6.25 x height - 5 x age + 5 = {fmt(bmr)}.")
