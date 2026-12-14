"""Demo program for the Break-Even Calculator Database (break-even-calculator-signature).
Run: python3 demo-break-even-calculator-signature.py
The calculator computes from the numbers given. All figures are demo figures, not a binding quote.
"""
# break-even-calculator-signature record 1: What A Break-Even Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
fixed = 10000
price = 50
variable = 30
contribution = price - variable
units = fixed / contribution
print(f"Worked example: fixed costs {fixed}, price {price} and variable cost {variable} — contribution ${fmt(contribution)}, break-even units {fmt(units)}.")
print(f"Equation: units = {fixed} / ({price} - {variable}) = {fmt(units)}.")
