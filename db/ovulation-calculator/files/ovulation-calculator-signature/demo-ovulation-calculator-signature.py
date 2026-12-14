"""Demo program for the Ovulation Calculator Database (ovulation-calculator-signature).
Run: python3 demo-ovulation-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# ovulation-calculator-signature record 1: What An Ovulation Calculator Is
import math
from datetime import date, timedelta
REF_DATE = date(2026, 1, 1)
def dstr(d):
    return (REF_DATE + timedelta(days=int(round(d)))).isoformat()
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
lmp_day = 31
cycle = 28
ovulation_day = lmp_day + cycle - 14
fertile_start = ovulation_day - 5
fertile_end = ovulation_day + 1
next_period = lmp_day + cycle
print(f"Worked example: first day of the last period {dstr(lmp_day)} and cycle {cycle} days — ovulation date {dstr(ovulation_day)}, fertile window start {dstr(fertile_start)}, fertile window end {dstr(fertile_end)}, next period start {dstr(next_period)}.")
print(f"Equation: ovulation_day = {dstr(lmp_day)} + {cycle} - 14 = {dstr(ovulation_day)}.")
