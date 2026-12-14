"""Demo program for the Auto Loan Calculator Database (auto-loan-calculator-signature).
Run: python3 demo-auto-loan-calculator-signature.py
The calculator computes from the numbers given.
"""
# auto-loan-calculator-signature record 1: What An Auto Loan Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
price = 30000
down_payment = 5000
rate = 6
years = 5
loan_amount = price - down_payment
r = rate / 1200
n_pay = years * 12
monthly_payment = loan_amount * r * (1 + r) ** n_pay / ((1 + r) ** n_pay - 1) if r > 0 else loan_amount / n_pay
total_paid = monthly_payment * n_pay
total_interest = total_paid - loan_amount
print(f"Worked example: price {price}, down payment {down_payment}, yearly rate {rate} percent and {years} years — loan amount {fmt(loan_amount)}, monthly payment {fmt(monthly_payment)}, total paid {fmt(total_paid)}, total interest {fmt(total_interest)}.")
print(f"Equation: loan amount = {price} - {down_payment} = {fmt(loan_amount)}.")
