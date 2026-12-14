"""Demo program for the Savings Calculator + Compound Interest Calculator Mix Database (savings-compound-interest-calculator-signature).
Run: python3 demo-savings-compound-interest-calculator-signature.py
The calculator computes from the numbers given.
"""
# savings-compound-interest-calculator-signature record 1: What A Savings Calculator + Compound Interest Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
P = 1000
r = 0.05
n = 10
contrib = 100
future_value = P * (1 + r) ** n + contrib * 12 * ((1 + r) ** n - 1) / r if r != 0 else P + contrib * 12 * n
total_contributions = contrib * 12 * n
interest_earned = future_value - P - total_contributions
print(f"Worked example: principal {P} dollars, annual rate {r}, years {n} and monthly contribution {contrib} dollars — future value {fmt(future_value)} dollars, total contributions {fmt(total_contributions)} dollars, interest earned {fmt(interest_earned)} dollars.")
print(f"Equation: future value = {P} x (1 + {r})^{n} + contributions = {fmt(future_value)}.")
