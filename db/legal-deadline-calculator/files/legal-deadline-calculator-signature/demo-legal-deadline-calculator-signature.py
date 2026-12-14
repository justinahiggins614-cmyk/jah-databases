"""Demo program for the Legal Deadline Calculator Database (legal-deadline-calculator-signature).
Run: python3 demo-legal-deadline-calculator-signature.py
The calculator computes from the numbers given.
"""
# legal-deadline-calculator-signature record 1: What A Legal Deadline Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: 365-day year; deadline day = ((start day - 1 + days) mod 365) + 1; weeks = days / 7.")
start_day = 100
days = 30
total = start_day - 1 + days
deadline_day = (total % 365) + 1
full_cycles = int(total // 365)
weeks = days / 7
print(f"Worked example: start day {start_day} and days to add {days} — deadline day {fmt(deadline_day)}, full cycles {fmt(full_cycles)}, weeks {fmt(weeks)}.")
print(f"Equation: deadline day = (({start_day} - 1 + {days}) mod 365) + 1 = {fmt(deadline_day)}.")
