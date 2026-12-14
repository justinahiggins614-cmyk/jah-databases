"""Demo program for the VAT Calculator Database (vat-calculator-signature).
Run: python3 demo-vat-calculator-signature.py
The calculator computes from the numbers given. All figures are demo figures, not a binding quote.
"""
# vat-calculator-signature record 1: What A VAT Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
net = 100
rate = 20
vat = net * rate / 100
gross = net + vat
print(f"Worked example: net price {net} and VAT rate {rate} percent — VAT ${fmt(vat)}, gross price ${fmt(gross)}.")
print(f"Equation: VAT = {net} x {rate}% = {fmt(vat)}.")
