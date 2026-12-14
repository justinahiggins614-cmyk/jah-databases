"""Demo program for the Blood Alcohol Calculator Database (blood-alcohol-calculator-signature).
Run: python3 demo-blood-alcohol-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# blood-alcohol-calculator-signature record 1: What A Blood Alcohol Calculator Is
import math
from datetime import date, timedelta
REF_DATE = date(2026, 1, 1)
def dstr(d):
    return (REF_DATE + timedelta(days=int(round(d)))).isoformat()
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight = 70
drinks = 3
hours = 1
sex = 1
r_factor = 0.68 if sex == 1 else 0.55
alcohol_grams = drinks * 14
body_water = weight * r_factor
bac = max(0.0, alcohol_grams / (body_water * 10) - 0.015 * hours)
hours_to_sober = bac / 0.015
print(f"Worked example: weight {weight} kilograms, {drinks} standard drinks, {hours} hours since the first drink, sex {sex} — blood alcohol {fmt(bac)} percent, alcohol {fmt(alcohol_grams)} grams, body water {fmt(body_water)} litres, hours until sober {fmt(hours_to_sober)}, body water factor {fmt(r_factor)}.")
print(f"Equation: bac = {drinks} x 14 / ({weight} x {fmt(r_factor)} x 10) - 0.015 x {hours} = {fmt(bac)}.")
