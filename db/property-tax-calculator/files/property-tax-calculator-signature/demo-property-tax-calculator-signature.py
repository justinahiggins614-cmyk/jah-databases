"""Demo program for the Property Tax Calculator Database (property-tax-calculator-signature).
Run: python3 demo-property-tax-calculator-signature.py
The calculator computes from the numbers given. All figures are demo figures, not a binding quote.
"""
# property-tax-calculator-signature record 25: A Worked Example, Continued
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
value = 250000
rate = 1.2
tax = value * rate / 100
monthly = tax / 12
print(f"Worked example: home value {value} and tax rate {rate} percent — annual tax ${fmt(tax)}, monthly tax ${fmt(monthly)}.")
print(f"Equation: tax = {value} x {rate}% = {fmt(tax)}.")
