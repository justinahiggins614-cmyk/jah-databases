"""Demo program for the Hourly Wage Calculator Database (hourly-wage-calculator-signature).
Run: python3 demo-hourly-wage-calculator-signature.py
The calculator computes from the numbers given.
"""
# hourly-wage-calculator-signature record 1: What An Hourly Wage Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
annual_salary = 52000
hours_per_week = 40
weeks_per_year = 52
hourly = annual_salary / (hours_per_week * weeks_per_year)
monthly = annual_salary / 12
weekly = annual_salary / weeks_per_year
print(f"Worked example: annual salary {annual_salary}, {hours_per_week} hours a week and {weeks_per_year} weeks a year — hourly wage {fmt(hourly)}, monthly pay {fmt(monthly)}, weekly pay {fmt(weekly)}.")
print(f"Equation: hourly wage = {annual_salary} / ({hours_per_week} x {weeks_per_year}) = {fmt(hourly)}.")
