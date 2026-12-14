"""Demo program for the Days Between Dates Calculator Database (days-between-dates-calculator-signature).
Run: python3 demo-days-between-dates-calculator-signature.py
The calculator computes from the numbers given.
"""
# days-between-dates-calculator-signature record 1: What A Days Between Dates Calculator Is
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
start_day = 30
end_day = 90
days = end_day - start_day
hours = days * 24
minutes = days * 1440
print(f"Worked example: start date {dstr(start_day)} to end date {dstr(end_day)} — days between {fmt(days)}, hours between {fmt(hours)}, minutes between {fmt(minutes)}.")
print(f"Equation: days = {dstr(end_day)} minus {dstr(start_day)} = {fmt(days)}.")
