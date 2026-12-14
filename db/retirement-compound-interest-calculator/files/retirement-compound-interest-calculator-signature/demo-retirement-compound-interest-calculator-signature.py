"""Demo program for the Retirement Calculator + Compound Interest Calculator Mix Database (retirement-compound-interest-calculator-signature).
Run: python3 demo-retirement-compound-interest-calculator-signature.py
The calculator computes from the numbers given.
"""
# retirement-compound-interest-calculator-signature record 1: What A Retirement Calculator + Compound Interest Calculator Mix Is
import math
import datetime
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
principal = 10000
monthly_contrib = 500
annual_rate = 0.07
years = 30
monthly_rate = annual_rate / 12
n_months = years * 12
growth_factor = (1 + monthly_rate) ** n_months
future_value = principal + monthly_contrib * n_months if annual_rate == 0 else principal * growth_factor + monthly_contrib * (growth_factor - 1) / monthly_rate
total_contributions = monthly_contrib * n_months
interest_earned = future_value - principal - total_contributions
growth_multiple = 0.0 if principal == 0 else future_value / principal
print(f"Worked example: starting balance {principal}, monthly contribution {monthly_contrib}, annual rate {annual_rate} and years {years} — future value {fmt(future_value)}, total contributions {fmt(total_contributions)}, interest earned {fmt(interest_earned)}, growth multiple {fmt(growth_multiple)}.")
print(f"Equation: future value = {principal} x (1 + {annual_rate} / 12)^({years} x 12) + contributions = {fmt(future_value)}.")
