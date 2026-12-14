"""Demo program for the Fertility Calculator Database (fertility-calculator-signature).
Run: python3 demo-fertility-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# fertility-calculator-signature record 1: What A Fertility Calculator Is
import math
from datetime import date, timedelta
REF_DATE = date(2026, 1, 1)
def dstr(d):
    return (REF_DATE + timedelta(days=int(round(d)))).isoformat()
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
lmp_day = 45
cycle = 29
fertile_start = lmp_day + cycle - 14 - 5
fertile_end = lmp_day + cycle - 14 + 1
ovulation_day = lmp_day + cycle - 14
next_period = lmp_day + cycle
print(f"Worked example: first day of the last period {dstr(lmp_day)} and cycle {cycle} days — fertile window start {dstr(fertile_start)}, fertile window end {dstr(fertile_end)}, ovulation date {dstr(ovulation_day)}, next period start {dstr(next_period)}.")
print(f"Equation: fertile window = ovulation {dstr(ovulation_day)} minus 5 to plus 1 = {dstr(fertile_start)} to {dstr(fertile_end)}.")
