"""Demo program for the Income Tax Calculator Database (income-tax-calculator-signature).
Run: python3 demo-income-tax-calculator-signature.py
The calculator computes from the numbers given.
"""
# income-tax-calculator-signature record 1: What An Income Tax Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
income = 60000
deduction = 10000
rate = 0.2
taxable = max(0, income - deduction)
tax = taxable * rate
after_tax = income - tax
print(f"Worked example: income {income} with deduction {deduction} at rate {rate} — taxable income {fmt(taxable)}, tax {fmt(tax)}, after-tax income {fmt(after_tax)}.")
print(f"Equation: tax = {fmt(taxable)} x {rate} = {fmt(tax)}.")
