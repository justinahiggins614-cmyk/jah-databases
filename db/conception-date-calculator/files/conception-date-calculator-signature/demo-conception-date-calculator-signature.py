"""Demo program for the Conception Date Calculator Database (conception-date-calculator-signature).
Run: python3 demo-conception-date-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# conception-date-calculator-signature record 1: What A Conception Date Calculator Is
import math
from datetime import date, timedelta
REF_DATE = date(2026, 1, 1)
def dstr(d):
    return (REF_DATE + timedelta(days=int(round(d)))).isoformat()
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
lmp_day = 31
cycle = 28
conception_day = lmp_day + 14 + (cycle - 28)
due_day = lmp_day + 280 + (cycle - 28)
scan_day = conception_day + 42
print(f"Worked example: first day of the last period {dstr(lmp_day)} and cycle {cycle} days — estimated conception date {dstr(conception_day)}, due date {dstr(due_day)}, first scan date {dstr(scan_day)}.")
print(f"Equation: conception_day = {dstr(lmp_day)} + 14 + ({cycle} - 28) = {dstr(conception_day)}.")
