"""Demo program for the Add Days Calculator Database (add-days-calculator-signature).
Run: python3 demo-add-days-calculator-signature.py
The calculator computes from the numbers given.
"""
# add-days-calculator-signature record 1: What An Add Days Calculator Is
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
days = 10
result_day = start_day + days
days_added = days
weekday_number = (result_day + 4) % 7
print(f"Worked example: start date {dstr(start_day)} and {days} days to add — result date {dstr(result_day)}, days added {fmt(days_added)}, weekday number {fmt(weekday_number)} (Sunday is zero).")
print(f"Equation: result_day = {dstr(start_day)} + {days} = {dstr(result_day)}.")
