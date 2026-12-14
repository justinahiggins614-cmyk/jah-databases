"""Demo program for the Compound Interest Calculator Database (compound-interest-calculator-signature).
Run: python3 demo-compound-interest-calculator-signature.py
The calculator computes from the numbers given.
"""
# compound-interest-calculator-signature record 1: Compound Interest, Worked: A Ten-Year Sum
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
P = 1000
r = 0.05
t = 10
n = 12
future_value = P * (1 + r / n) ** (n * t)
interest_earned = future_value - P
print(f"Worked example: principal {P}, rate {r}, years {t}, {n} times a year — future value {fmt(future_value)}, interest earned {fmt(interest_earned)}.")
print(f"Equation: future value = {P} at rate {r} for {t} years, {n} times a year = {fmt(future_value)}.")
