"""Demo program for the Mortgage Calculator + Home Affordability Calculator Mix Database (mortgage-home-affordability-calculator-signature).
Run: python3 demo-mortgage-home-affordability-calculator-signature.py
The calculator computes from the numbers given.
"""
# mortgage-home-affordability-calculator-signature record 1: What A Mortgage Calculator + Home Affordability Calculator Mix Is
import math
import datetime
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
principal = 300000
annual_rate = 0.06
years = 30
annual_income = 100000
monthly_rate = annual_rate / 12
n_payments = years * 12
monthly_payment = principal / n_payments if annual_rate == 0 else principal * monthly_rate / (1 - (1 + monthly_rate) ** (-n_payments))
total_paid = monthly_payment * n_payments
affordable_monthly = annual_income * 0.28 / 12
max_loan = affordable_monthly * n_payments if annual_rate == 0 else affordable_monthly * (1 - (1 + monthly_rate) ** (-n_payments)) / monthly_rate
print(f"Worked example: principal {principal}, annual rate {annual_rate}, years {years} and annual income {annual_income} — monthly payment {fmt(monthly_payment)}, total paid {fmt(total_paid)}, affordable monthly payment {fmt(affordable_monthly)}, largest affordable loan {fmt(max_loan)}.")
print(f"Equation: monthly payment = {principal} x ({annual_rate} / 12) / (1 - (1 + {annual_rate} / 12)^(-{years} x 12)) = {fmt(monthly_payment)}.")
