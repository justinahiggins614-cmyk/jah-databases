"""Demo program for the Mortgage Calculator + Property Tax Calculator Mix Database (mortgage-property-tax-calculator-signature).
Run: python3 demo-mortgage-property-tax-calculator-signature.py
The calculator computes from the numbers given.
"""
# mortgage-property-tax-calculator-signature record 1: What A Mortgage Calculator + Property Tax Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
P = 300000
r = 0.06
n = 30
tax_rate = 1.2
monthly_payment = P * (r / 12) / (1 - (1 + r / 12) ** (-n * 12)) if r != 0 else P / (n * 12)
monthly_tax = P * tax_rate / 100 / 12
total_monthly = monthly_payment + monthly_tax
annual_tax = P * tax_rate / 100
print(f"Worked example: principal {P} dollars, annual rate {r}, term {n} years and tax rate {tax_rate} percent — monthly loan payment {fmt(monthly_payment)} dollars, monthly property tax {fmt(monthly_tax)} dollars, total monthly payment {fmt(total_monthly)} dollars, annual property tax {fmt(annual_tax)} dollars.")
print(f"Equation: monthly payment = {P} x (r/12) / (1 - (1 + r/12)^(-n x 12)) = {fmt(monthly_payment)}.")
