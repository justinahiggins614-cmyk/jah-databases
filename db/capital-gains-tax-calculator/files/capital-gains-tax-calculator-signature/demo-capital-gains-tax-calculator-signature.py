"""Demo program for the Capital Gains Tax Calculator Database (capital-gains-tax-calculator-signature).
Run: python3 demo-capital-gains-tax-calculator-signature.py
The calculator computes from the numbers given. All figures are demo figures, not a binding quote.
"""
# capital-gains-tax-calculator-signature record 1: What A Capital Gains Tax Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
buy = 1000
sell = 1500
rate = 15
gain = sell - buy
tax = gain * rate / 100 if gain > 0 else 0
print(f"Worked example: buy price {buy}, sell price {sell} and tax rate {rate} percent — gain ${fmt(gain)}, tax ${fmt(tax)}.")
print(f"Equation: gain = {sell} - {buy} = {fmt(gain)}.")
