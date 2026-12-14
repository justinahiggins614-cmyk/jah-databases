"""Demo program for the Hours Calculator Database (hours-calculator-signature).
Run: python3 demo-hours-calculator-signature.py
The calculator computes from the numbers given.
"""
# hours-calculator-signature record 1: What An Hours Calculator Is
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
hours = 2
minutes = 30
total_minutes = hours * 60 + minutes
total_seconds = total_minutes * 60
decimal_hours = total_minutes / 60
print(f"Worked example: {hours} hours and {minutes} minutes — total {fmt(total_minutes)} minutes, total {fmt(total_seconds)} seconds, decimal {fmt(decimal_hours)} hours.")
print(f"Equation: total_minutes = {hours} x 60 + {minutes} = {fmt(total_minutes)}.")
