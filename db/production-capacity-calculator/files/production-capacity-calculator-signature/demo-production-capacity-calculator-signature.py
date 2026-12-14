"""Demo program for the Production Capacity Calculator Database (production-capacity-calculator-signature).
Run: python3 demo-production-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# production-capacity-calculator-signature record 1: What A Production Capacity Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: daily capacity = units per hour x hours per day x production lines; weekly capacity = daily capacity x 5 (five-day week).")
rate = 120
hours = 8
lines = 3
daily_capacity = rate * hours * lines
weekly_capacity = daily_capacity * 5
print(f"Worked example: units per hour {rate}, hours per day {hours} and production lines {lines} — daily capacity {fmt(daily_capacity)}, weekly capacity {fmt(weekly_capacity)}.")
print(f"Equation: daily capacity = {rate} x {hours} x {lines} = {fmt(daily_capacity)}.")
