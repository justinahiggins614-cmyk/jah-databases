"""Demo program for the Mortgage Calculator + Down Payment Calculator Mix Database (mortgage-down-payment-calculator-signature).
Run: python3 demo-mortgage-down-payment-calculator-signature.py
The calculator computes from the numbers given.
"""
# mortgage-down-payment-calculator-signature record 1: What A Mortgage Calculator + Down Payment Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def monthly_payment(principal, rate_pct, years):
    n = years * 12
    r = rate_pct / 100 / 12
    if r == 0:
        return principal / n
    return principal * r / (1 - (1 + r) ** (-n))
principal = 300000
down_pct = 20
rate_pct = 6
years = 30
down_payment = principal * down_pct / 100
loan_amount = principal - down_payment
payments = years * 12
monthly_payment = monthly_payment(loan_amount, rate_pct, years)
total_paid = monthly_payment * payments
total_interest = total_paid - loan_amount
print(f"Worked example: price {principal} dollars, down payment {down_pct} percent, annual rate {rate_pct} percent and term {years} years — down payment {fmt(down_payment)}, loan amount {fmt(loan_amount)}, monthly payment {fmt(monthly_payment)}, number of payments {fmt(payments)}, total paid {fmt(total_paid)}, total interest {fmt(total_interest)}.")
print(f"Equation: monthly payment from price {principal}, down payment {down_pct} percent, rate {rate_pct} percent and {years} years = {fmt(monthly_payment)}.")
