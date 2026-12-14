"""Demo program for the Auto Loan Calculator + Car Affordability Calculator Mix Database (auto-loan-car-affordability-calculator-signature).
Run: python3 demo-auto-loan-car-affordability-calculator-signature.py
The calculator computes from the numbers given.
"""
# auto-loan-car-affordability-calculator-signature record 1: What An Auto Loan Calculator + Car Affordability Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
P = 20000
r = 0.06
n = 60
income = 5000
monthly_payment = P * (r / 12) / (1 - (1 + r / 12) ** -n) if r != 0 else P / n
total_paid = monthly_payment * n
total_interest = total_paid - P
affordable_payment = income * 0.20
print(f"Worked example: principal {P} dollars, annual rate {r}, term {n} months and monthly income {income} dollars — monthly payment {fmt(monthly_payment)} dollars, total paid {fmt(total_paid)} dollars, total interest {fmt(total_interest)} dollars, affordable monthly payment {fmt(affordable_payment)} dollars.")
print(f"Equation: monthly payment = {P} x (r/12) / (1 - (1 + r/12)^-n) = {fmt(monthly_payment)}.")
