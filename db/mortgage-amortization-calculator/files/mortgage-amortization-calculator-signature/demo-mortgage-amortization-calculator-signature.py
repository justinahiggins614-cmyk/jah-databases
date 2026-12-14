"""Demo program for the Mortgage Calculator + Amortization Calculator Mix Database (mortgage-amortization-calculator-signature).
Run: python3 demo-mortgage-amortization-calculator-signature.py
The calculator computes from the numbers given.
"""
# mortgage-amortization-calculator-signature record 1: What A Mortgage Calculator + Amortization Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
principal = 300000
annual_rate_pct = 6
years = 30
monthly_rate = annual_rate_pct / 100 / 12
n_payments = years * 12
monthly_payment = principal * monthly_rate / (1 - (1 + monthly_rate) ** (-n_payments)) if annual_rate_pct != 0 else principal / n_payments
total_paid = monthly_payment * n_payments
total_interest = total_paid - principal
first_interest = principal * monthly_rate
first_principal = monthly_payment - first_interest
balance_after_12 = principal - 12 * monthly_payment if annual_rate_pct == 0 else principal * (1 + monthly_rate) ** 12 - monthly_payment * (((1 + monthly_rate) ** 12 - 1) / monthly_rate)
print(f"Worked example: principal {principal}, annual rate {annual_rate_pct} percent and term {years} years — monthly payment {fmt(monthly_payment)}, total paid {fmt(total_paid)}, total interest {fmt(total_interest)}, first payment interest {fmt(first_interest)}, first payment principal {fmt(first_principal)}, balance after twelve payments {fmt(balance_after_12)}.")
print(f"Equation: monthly payment = {principal} x r / (1 - (1 + r)^-n) = {fmt(monthly_payment)}.")
