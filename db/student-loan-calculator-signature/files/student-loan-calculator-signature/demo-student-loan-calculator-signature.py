"""Demo program for the Student Loan Calculator Database (student-loan-calculator-signature).
Run: python3 demo-student-loan-calculator-signature.py
The calculator computes from the numbers given.
"""
# student-loan-calculator-signature record 1: What A Student Loan Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
principal = 25000
rate = 5
years = 10
r = rate / 1200
n_pay = years * 12
monthly_payment = principal * r * (1 + r) ** n_pay / ((1 + r) ** n_pay - 1) if r > 0 else principal / n_pay
total_paid = monthly_payment * n_pay
total_interest = total_paid - principal
print(f"Worked example: principal {principal}, yearly rate {rate} percent and {years} years — monthly payment {fmt(monthly_payment)}, total paid {fmt(total_paid)}, total interest {fmt(total_interest)}.")
print(f"Equation: monthly payment = {principal} at {rate} percent over {years} years = {fmt(monthly_payment)}.")
