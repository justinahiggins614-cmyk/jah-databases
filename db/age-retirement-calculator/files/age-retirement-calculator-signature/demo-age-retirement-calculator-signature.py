"""Demo program for the Age Calculator + Retirement Calculator Mix Database (age-retirement-calculator-signature).
Run: python3 demo-age-retirement-calculator-signature.py
The calculator computes from the numbers given.
"""
# age-retirement-calculator-signature record 1: What An Age Calculator + Retirement Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
age_years = 30
retirement_age = 65
current_savings = 10000
monthly_contribution = 500
years_to_retirement = retirement_age - age_years
total_contributions = monthly_contribution * 12 * years_to_retirement
future_value = current_savings * (1.05 ** years_to_retirement) + monthly_contribution * 12 * ((1.05 ** years_to_retirement) - 1) / 0.05
total_saved = current_savings + total_contributions
print(f"Worked example: age {age_years} years, retirement age {retirement_age} years, savings {current_savings} dollars and monthly contribution {monthly_contribution} dollars — years to retirement {fmt(years_to_retirement)}, total contributions {fmt(total_contributions)}, future value {fmt(future_value)}, total saved {fmt(total_saved)}.")
print(f"Equation: future value from age {age_years}, retirement age {retirement_age}, savings {current_savings} and monthly contribution {monthly_contribution} = {fmt(future_value)}.")
