"""Demo program for the Salary Calculator + Overtime Calculator Mix Database (salary-overtime-calculator-signature).
Run: python3 demo-salary-overtime-calculator-signature.py
The calculator computes from the numbers given.
"""
# salary-overtime-calculator-signature record 1: What A Salary Calculator + Overtime Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
hourly_rate = 25
hours_per_week = 40
overtime_hours = 10
overtime_multiplier = 1.5
regular_pay = hourly_rate * hours_per_week
overtime_pay = hourly_rate * overtime_multiplier * overtime_hours
weekly_pay = regular_pay + overtime_pay
annual_pay = weekly_pay * 52
print(f"Worked example: hourly rate {hourly_rate} dollars, regular hours {hours_per_week} per week, overtime {overtime_hours} hours per week and overtime multiplier {overtime_multiplier} — regular pay {fmt(regular_pay)}, overtime pay {fmt(overtime_pay)}, weekly pay {fmt(weekly_pay)}, annual pay {fmt(annual_pay)}.")
print(f"Equation: weekly pay = {hourly_rate} x {hours_per_week} + {hourly_rate} x {overtime_multiplier} x {overtime_hours} = {fmt(weekly_pay)}.")
