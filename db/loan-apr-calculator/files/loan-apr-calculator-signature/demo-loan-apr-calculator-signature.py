"""Demo program for the Loan Calculator + APR Calculator Mix Database (loan-apr-calculator-signature).
Run: python3 demo-loan-apr-calculator-signature.py
The calculator computes from the numbers given.
"""
# loan-apr-calculator-signature record 1: What A Loan Calculator + APR Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
principal = 10000
annual_rate_pct = 6
years = 5
fees = 200
monthly_rate = annual_rate_pct / 100 / 12
n_payments = years * 12
monthly_payment = principal * monthly_rate / (1 - (1 + monthly_rate) ** (-n_payments)) if annual_rate_pct != 0 else principal / n_payments
total_paid = monthly_payment * n_payments + fees
total_interest = monthly_payment * n_payments - principal
effective_annual_rate = ((1 + monthly_rate) ** 12 - 1) * 100
apr_with_fees = 0.0 if principal == 0 else ((total_paid / principal) ** (1 / years) - 1) * 100
print(f"Worked example: principal {principal}, annual rate {annual_rate_pct} percent, term {years} years and fees {fees} — monthly payment {fmt(monthly_payment)}, total paid {fmt(total_paid)}, total interest {fmt(total_interest)}, effective annual rate {fmt(effective_annual_rate)} percent, annual percentage rate with fees {fmt(apr_with_fees)} percent.")
print(f"Equation: monthly payment = {principal} x r / (1 - (1 + r)^-n) = {fmt(monthly_payment)}.")
