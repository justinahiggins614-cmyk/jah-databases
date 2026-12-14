"""Demo program for the Pregnancy Weight Gain Calculator Database (pregnancy-weight-gain-calculator-signature).
Run: python3 demo-pregnancy-weight-gain-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# pregnancy-weight-gain-calculator-signature record 1: What A Pregnancy Weight Gain Calculator Is
import math
from datetime import date, timedelta
REF_DATE = date(2026, 1, 1)
def dstr(d):
    return (REF_DATE + timedelta(days=int(round(d)))).isoformat()
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight = 65
height = 165
week = 20
bmi = weight / (height / 100) ** 2
total_min = 12.5 if bmi < 18.5 else (11.5 if bmi < 25 else (7.0 if bmi < 30 else 5.0))
total_max = 18.0 if bmi < 18.5 else (16.0 if bmi < 25 else (11.5 if bmi < 30 else 9.0))
weekly_rate = 0.51 if bmi < 18.5 else (0.42 if bmi < 25 else (0.28 if bmi < 30 else 0.22))
gain_min = (0.5 * week / 13) if week <= 13 else (0.5 + (week - 13) * weekly_rate)
gain_max = (2.0 * week / 13) if week <= 13 else (2.0 + (week - 13) * weekly_rate)
print(f"Worked example: weight {weight} kilograms, height {height} centimetres, week {week} of pregnancy — body mass index {fmt(bmi)}, recommended total gain {fmt(total_min)} kilograms at the low end, recommended total gain {fmt(total_max)} kilograms at the high end, weekly gain rate {fmt(weekly_rate)} kilograms a week, gain so far {fmt(gain_min)} kilograms at the low end, gain so far {fmt(gain_max)} kilograms at the high end.")
print(f"Equation: bmi = {weight} / ({height} / 100)^2 = {fmt(bmi)} (bands 18.5, 25, 30).")
