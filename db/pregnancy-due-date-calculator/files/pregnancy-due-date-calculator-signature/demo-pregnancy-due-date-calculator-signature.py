"""Demo program for the Pregnancy Due Date Calculator Database (pregnancy-due-date-calculator-signature).
Run: python3 demo-pregnancy-due-date-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# pregnancy-due-date-calculator-signature record 1: What A Pregnancy Due Date Calculator Is
import math
from datetime import date, timedelta
REF_DATE = date(2026, 1, 1)
def dstr(d):
    return (REF_DATE + timedelta(days=int(round(d)))).isoformat()
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
lmp_day = 31
cycle = 28
due_day = lmp_day + 280 + (cycle - 28)
conception_day = lmp_day + 14 + (cycle - 28)
tri1_end = lmp_day + 91 + (cycle - 28)
print(f"Worked example: first day of the last period {dstr(lmp_day)} and cycle {cycle} days — due date {dstr(due_day)}, estimated conception date {dstr(conception_day)}, end of first trimester {dstr(tri1_end)}.")
print(f"Equation: due_day = {dstr(lmp_day)} + 280 + ({cycle} - 28) = {dstr(due_day)}.")
