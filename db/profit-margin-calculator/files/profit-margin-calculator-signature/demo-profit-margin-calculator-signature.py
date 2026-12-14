"""Demo program for the Profit Margin Calculator Database (profit-margin-calculator-signature).
Run: python3 demo-profit-margin-calculator-signature.py
The calculator computes from the numbers given. All figures are demo figures, not a binding quote.
"""
# profit-margin-calculator-signature record 1: What A Profit Margin Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
revenue = 1000
cost = 600
profit = revenue - cost
margin = 0 if revenue == 0 else profit / revenue * 100
print(f"Worked example: revenue {revenue} and cost {cost} — profit ${fmt(profit)}, margin {fmt(margin)} percent.")
print(f"Equation: profit = {revenue} - {cost} = {fmt(profit)}.")
