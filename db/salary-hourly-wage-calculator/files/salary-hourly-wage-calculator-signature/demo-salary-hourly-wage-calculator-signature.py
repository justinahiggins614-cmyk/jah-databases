"""Demo program for the Salary Calculator + Hourly Wage Calculator Mix Database (salary-hourly-wage-calculator-signature).
Run: python3 demo-salary-hourly-wage-calculator-signature.py
The calculator computes from the numbers given.
"""
# salary-hourly-wage-calculator-signature record 1: What A Salary Calculator + Hourly Wage Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
annual = 52000
hours = 40
weeks = 52
hourly = annual / (hours * weeks)
weekly = annual / weeks
monthly = annual / 12
print(f"Worked example: annual salary {annual} dollars, hours per week {hours} and weeks per year {weeks} — hourly wage {fmt(hourly)} dollars, weekly pay {fmt(weekly)} dollars, monthly pay {fmt(monthly)} dollars.")
print(f"Equation: hourly wage = {annual} / ({hours} x {weeks}) = {fmt(hourly)}.")
