"""Demo program for the Sales Tax Calculator Database (sales-tax-calculator-signature).
Run: python3 demo-sales-tax-calculator-signature.py
The calculator computes from the numbers given. All figures are demo figures, not a binding quote.
"""
# sales-tax-calculator-signature record 1: What A Sales Tax Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
price = 100
rate = 8
tax = price * rate / 100
total = price + tax
print(f"Worked example: price {price} and rate {rate} percent — sales tax ${fmt(tax)}, total ${fmt(total)}.")
print(f"Equation: tax = {price} x {rate}% = {fmt(tax)}.")
