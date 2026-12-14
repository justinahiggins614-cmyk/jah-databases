"""Demo program for the Age Calculator Database (age-calculator-signature).
Run: python3 demo-age-calculator-signature.py
The calculator computes from the numbers given.
"""
# age-calculator-signature record 25: What An Age Calculator Is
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
birth_day = -12984
as_of_day = 0
years = _age_parts(birth_day, as_of_day)[0]
months = _age_parts(birth_day, as_of_day)[1]
days = _age_parts(birth_day, as_of_day)[2]
total_days = _age_parts(birth_day, as_of_day)[3]
print(f"Worked example: birth date {dstr(birth_day)} and as-of date {dstr(as_of_day)} — age {fmt(years)} years, age {fmt(months)} months, age {fmt(days)} days, total {fmt(total_days)} days.")
print(f"Equation: age = {dstr(as_of_day)} minus {dstr(birth_day)} = {fmt(years)} years, {fmt(months)} months, {fmt(days)} days, {fmt(total_days)} days in all.")
