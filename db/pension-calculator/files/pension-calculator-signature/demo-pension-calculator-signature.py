"""Demo program for the Pension Calculator Database (pension-calculator-signature).
Run: python3 demo-pension-calculator-signature.py
The calculator computes from the numbers given.
"""
# pension-calculator-signature record 1: What A Pension Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
years = 30
salary = 80000
accrual = 0.02
annual_pension = years * accrual * salary
monthly_pension = annual_pension / 12
print(f"Worked example: years of service {years}, final salary {salary}, accrual rate {accrual} — yearly pension {fmt(annual_pension)}, monthly pension {fmt(monthly_pension)}.")
print(f"Equation: yearly pension = {years} years at rate {accrual} of salary {salary} = {fmt(annual_pension)}.")
