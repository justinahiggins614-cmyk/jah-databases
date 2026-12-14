"""Demo program for the Salary Calculator Database (salary-calculator-signature).
Run: python3 demo-salary-calculator-signature.py
The calculator computes from the numbers given.
"""
# salary-calculator-signature record 25: What a Working Salary Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
hourly_rate = 25
hours_per_week = 40
weeks_per_year = 52
annual = hourly_rate * hours_per_week * weeks_per_year
monthly = annual / 12
weekly = hourly_rate * hours_per_week
daily = weekly / 5
print(f"Worked example: hourly rate {hourly_rate}, {hours_per_week} hours a week and {weeks_per_year} weeks a year — annual pay {fmt(annual)}, monthly pay {fmt(monthly)}, weekly pay {fmt(weekly)}, daily pay {fmt(daily)}.")
print(f"Equation: annual pay = {hourly_rate} x {hours_per_week} x {weeks_per_year} = {fmt(annual)}.")
