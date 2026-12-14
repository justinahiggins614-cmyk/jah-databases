"""Demo program for the Hourly to Salary Calculator Database (hourly-to-salary-calculator-signature).
Run: python3 demo-hourly-to-salary-calculator-signature.py
The calculator computes from the numbers given.
"""
# hourly-to-salary-calculator-signature record 1: What An Hourly to Salary Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _htsh(i):
    rate, hours, weeks = i["rate"], i["hours"], i["weeks"]
    annual = rate * hours * weeks
    return {"annual": annual, "monthly": annual / 12.0, "weekly": rate * hours}, None
rate = 25
hours = 40
weeks = 52
res, err = _htsh({'rate': rate, 'hours': hours, 'weeks': weeks})
annual = res['annual']
monthly = res['monthly']
weekly = res['weekly']
print(f"Worked example: hourly rate {rate} dollars, {hours} hours a week, {weeks} weeks a year — annual salary {fmt(annual)} dollars, monthly salary {fmt(monthly)} dollars, weekly pay {fmt(weekly)} dollars.")
print(f"Equation: annual salary = {rate} x {hours} x {weeks} = {fmt(annual)}.")
