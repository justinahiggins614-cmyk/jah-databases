"""Demo program for the Gas Consumption Calculator Database (gas-consumption-calculator-signature).
Run: python3 demo-gas-consumption-calculator-signature.py
The calculator computes from the numbers given.
"""
# gas-consumption-calculator-signature record 1: What A Gas Consumption Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
d = 300
e = 25
p = 3.5
gallons = d / e
cost = d / e * p
print(f"Worked example: distance {d} miles, efficiency {e} miles per gallon and price {p} dollars per gallon — gallons {fmt(gallons)}, fuel cost {fmt(cost)} dollars.")
print(f"Equation: gallons = {d} / {e} = {fmt(gallons)}.")
