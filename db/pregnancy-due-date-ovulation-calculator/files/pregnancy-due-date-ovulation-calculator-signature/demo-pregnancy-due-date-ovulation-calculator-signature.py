"""Demo program for the Pregnancy Due Date Calculator + Ovulation Calculator Mix Database (pregnancy-due-date-ovulation-calculator-signature).
Run: python3 demo-pregnancy-due-date-ovulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# pregnancy-due-date-ovulation-calculator-signature record 1: What A Pregnancy Due Date Calculator + Ovulation Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
lmp_day = 0
cycle_days = 28
due_day = lmp_day + 280
ovulation_day = lmp_day + cycle_days - 14
fertile_start_day = ovulation_day - 5
fertile_end_day = ovulation_day + 1
print(f"Worked example: last period day {lmp_day} and cycle length {cycle_days} days, counted in days since 1 January 2024 — due date day {fmt(due_day)}, ovulation day {fmt(ovulation_day)}, fertile window start day {fmt(fertile_start_day)}, fertile window end day {fmt(fertile_end_day)}.")
print(f"Equation: due date day = {lmp_day} + 280 = {fmt(due_day)}.")
