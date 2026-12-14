"""Demo program for the TDEE Calculator Database (tdee-calculator-signature).
Run: python3 demo-tdee-calculator-signature.py
The calculator computes from the numbers given.
"""
# tdee-calculator-signature record 1: What A TDEE Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
bmr = 1600
activity = 1.55
tdee = bmr * activity
weekly = tdee * 7.0
per_hour = tdee / 24
print(f"Worked example: BMR {bmr} and activity factor {activity} — TDEE {fmt(tdee)}, weekly TDEE {fmt(weekly)}, TDEE per hour {fmt(per_hour)}.")
print(f"Equation: TDEE = BMR x activity factor = {fmt(tdee)}.")
