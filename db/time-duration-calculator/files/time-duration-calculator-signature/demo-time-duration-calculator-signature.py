"""Demo program for the Time Duration Calculator Database (time-duration-calculator-signature).
Run: python3 demo-time-duration-calculator-signature.py
The calculator computes from the numbers given.
"""
# time-duration-calculator-signature record 1: What A Time Duration Calculator Is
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
start_minutes = 300
end_minutes = 600
total_minutes = (end_minutes + 1440 - start_minutes) % 1440
duration_hours = total_minutes / 60
duration_seconds = total_minutes * 60
print(f"Worked example: start time {start_minutes} minutes after midnight to end time {end_minutes} minutes after midnight — duration {fmt(total_minutes)} minutes, duration {fmt(duration_hours)} hours, duration {fmt(duration_seconds)} seconds.")
print(f"Equation: total_minutes = {end_minutes} minus {start_minutes} = {fmt(total_minutes)}.")
