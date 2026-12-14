"""Demo program for the Sleep Calculator Database (sleep-calculator-signature).
Run: python3 demo-sleep-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# sleep-calculator-signature record 1: What A Sleep Calculator Is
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
wake_minutes = 420
cycles = 5
bedtime_minutes = (wake_minutes - cycles * 90) % 1440
sleep_minutes = cycles * 90
sleep_hours = cycles * 1.5
print(f"Worked example: wake time {wake_minutes} minutes after midnight and {cycles} sleep cycles — bedtime {fmt(bedtime_minutes)} minutes after midnight, sleep {fmt(sleep_minutes)} minutes, sleep {fmt(sleep_hours)} hours.")
print(f"Equation: bedtime = {wake_minutes} minus {cycles} x 90 = {fmt(bedtime_minutes)}.")
