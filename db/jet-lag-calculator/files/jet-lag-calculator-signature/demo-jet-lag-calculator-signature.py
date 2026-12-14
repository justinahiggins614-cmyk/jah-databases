"""Demo program for the Jet Lag Calculator Database (jet-lag-calculator-signature).
Run: python3 demo-jet-lag-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# jet-lag-calculator-signature record 1: What A Jet Lag Calculator Is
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
home_offset = -5
dest_offset = 1
flight_hours = 8
time_difference = dest_offset - home_offset
adjustment_days = abs(dest_offset - home_offset)
eastward = (1 if dest_offset > home_offset else 0)
print(f"Worked example: home offset {home_offset} hours, destination offset {dest_offset} hours, flight {flight_hours} hours — time difference {fmt(time_difference)} hours, adjustment {fmt(adjustment_days)} days at one hour a day, eastward {fmt(eastward)} (one for east, zero for west).")
print(f"Equation: time_difference = {dest_offset} minus {home_offset} = {fmt(time_difference)}.")
