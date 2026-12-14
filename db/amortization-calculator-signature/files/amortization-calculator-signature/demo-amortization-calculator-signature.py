"""Demo program for the Amortization Calculator Database (amortization-calculator-signature).
Run: python3 demo-amortization-calculator-signature.py
The calculator computes from the numbers given.
"""
# amortization-calculator-signature record 1: What An Amortization Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
principal = 300000
rate = 6
years = 30
r = rate / 1200
n_pay = years * 12
monthly_payment = principal * r * (1 + r) ** n_pay / ((1 + r) ** n_pay - 1) if r > 0 else principal / n_pay
total_paid = monthly_payment * n_pay
total_interest = total_paid - principal
first_interest = principal * r
first_principal = monthly_payment - first_interest
print(f"Worked example: principal {principal}, yearly rate {rate} percent and {years} years — monthly payment {fmt(monthly_payment)}, total paid {fmt(total_paid)}, total interest {fmt(total_interest)}, first month interest {fmt(first_interest)}, first month principal {fmt(first_principal)}.")
print(f"Equation: first month interest = {principal} x {rate} / 1200 = {fmt(first_interest)}.")
