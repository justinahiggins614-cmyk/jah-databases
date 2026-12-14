"""Demo program for the Countdown Calculator Database (countdown-calculator-signature).
Run: python3 demo-countdown-calculator-signature.py
The calculator computes from the numbers given.
"""
# countdown-calculator-signature record 1: What A Countdown Calculator Is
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
from_day = 30
target_day = 60
days_left = target_day - from_day
weeks_left = days_left / 7
hours_left = days_left * 24
print(f"Worked example: from date {dstr(from_day)} to target date {dstr(target_day)} — days left {fmt(days_left)}, weeks left {fmt(weeks_left)}, hours left {fmt(hours_left)}.")
print(f"Equation: days_left = {dstr(target_day)} minus {dstr(from_day)} = {fmt(days_left)}.")
