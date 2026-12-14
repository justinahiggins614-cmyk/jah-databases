"""Demo program for the Blood Pressure Category Calculator Database (blood-pressure-category-calculator-signature).
Run: python3 demo-blood-pressure-category-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# blood-pressure-category-calculator-signature record 1: What A Blood Pressure Category Calculator Is
import math
from datetime import date, timedelta
REF_DATE = date(2026, 1, 1)
def dstr(d):
    return (REF_DATE + timedelta(days=int(round(d)))).isoformat()
def _age_parts(birth_day, as_of_day):
    b = REF_DATE + timedelta(days=int(birth_day))
    a = REF_DATE + timedelta(days=int(as_of_day))
    y = a.year - b.year; m = a.month - b.month; d = a.day - b.day
    if d < 0:
        m -= 1
        d += (date(a.year, a.month, 1) - timedelta(days=1)).day
    if m < 0:
        y -= 1; m += 12
    return (y, m, d, int(as_of_day) - int(birth_day))
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
systolic = 120
diastolic = 80
category_code = (4 if systolic > 180 or diastolic > 120 else (3 if systolic >= 140 or diastolic >= 90 else (2 if systolic >= 130 or diastolic >= 80 else (1 if systolic >= 120 else 0))))
mean_arterial_pressure = (systolic + 2 * diastolic) / 3
pulse_pressure = systolic - diastolic
print(f"Worked example: systolic pressure {systolic} and diastolic pressure {diastolic} millimetres of mercury — category code {fmt(category_code)} (zero normal, one elevated, two stage one, three stage two, four crisis), mean arterial pressure {fmt(mean_arterial_pressure)} millimetres of mercury, pulse pressure {fmt(pulse_pressure)} millimetres of mercury.")
print(f"Equation: category = {systolic} over {diastolic} = {fmt(category_code)}; mean arterial pressure = {fmt(mean_arterial_pressure)}.")
