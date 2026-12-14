"""Demo program for the Salary to Hourly Calculator Database (salary-to-hourly-calculator-signature).
Run: python3 demo-salary-to-hourly-calculator-signature.py
The calculator computes from the numbers given.
"""
# salary-to-hourly-calculator-signature record 1: What A Salary to Hourly Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _sths(i):
    salary, hours, weeks = i["salary"], i["hours"], i["weeks"]
    if hours <= 0:
        return None, "Hours per week must be greater than zero."
    if weeks <= 0:
        return None, "Weeks per year must be greater than zero."
    hourly = salary / (hours * weeks)
    return {"hourly": hourly, "monthly": salary / 12.0, "weekly": salary / weeks}, None
salary = 52000
hours = 40
weeks = 52
res, err = _sths({'salary': salary, 'hours': hours, 'weeks': weeks})
hourly = res['hourly']
monthly = res['monthly']
weekly = res['weekly']
print(f"Worked example: annual salary {salary} dollars, {hours} hours a week, {weeks} weeks a year — hourly rate {fmt(hourly)} dollars, monthly salary {fmt(monthly)} dollars, weekly pay {fmt(weekly)} dollars.")
print(f"Equation: hourly rate = {salary} over ({hours} x {weeks}) = {fmt(hourly)}.")
