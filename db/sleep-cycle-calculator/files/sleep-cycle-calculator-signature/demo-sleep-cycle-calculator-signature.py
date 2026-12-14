"""Demo program for the Sleep Cycle Calculator Database (sleep-cycle-calculator-signature).
Run: python3 demo-sleep-cycle-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# sleep-cycle-calculator-signature record 1: What A Sleep Cycle Calculator Is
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
bedtime_minutes = 600
wake_minutes = 900
duration_minutes = (wake_minutes + 1440 - bedtime_minutes) % 1440
cycles = duration_minutes // 90
sleep_minutes = cycles * 90
leftover_minutes = duration_minutes - sleep_minutes
print(f"Worked example: bedtime {bedtime_minutes} minutes after midnight and wake time {wake_minutes} minutes after midnight — sleep duration {fmt(duration_minutes)} minutes, sleep cycles {fmt(cycles)}, sleep in cycles {fmt(sleep_minutes)} minutes, leftover {fmt(leftover_minutes)} minutes.")
print(f"Equation: cycles = ({wake_minutes} minus {bedtime_minutes}) / 90 = {fmt(cycles)}.")
