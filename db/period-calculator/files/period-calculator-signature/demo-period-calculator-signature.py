"""Demo program for the Period Calculator Database (period-calculator-signature).
Run: python3 demo-period-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# period-calculator-signature record 1: What A Period Calculator Is
import math
from datetime import date, timedelta
REF_DATE = date(2026, 1, 1)
def dstr(d):
    return (REF_DATE + timedelta(days=int(round(d)))).isoformat()
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
last_day = 31
cycle = 28
period_length = 5
next_start = last_day + cycle
next_end = next_start + period_length - 1
ovulation_day = last_day + cycle - 14
following_start = last_day + 2 * cycle
print(f"Worked example: first day of the last period {dstr(last_day)}, cycle {cycle} days, period length {period_length} days — next period start {dstr(next_start)}, next period end {dstr(next_end)}, ovulation date {dstr(ovulation_day)}, following period start {dstr(following_start)}.")
print(f"Equation: next_start = {dstr(last_day)} + {cycle} = {dstr(next_start)}; ovulation 14 days before the next start.")
