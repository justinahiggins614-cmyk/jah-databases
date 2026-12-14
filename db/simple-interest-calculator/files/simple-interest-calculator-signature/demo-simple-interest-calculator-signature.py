"""Demo program for the Simple Interest Calculator Database (simple-interest-calculator-signature).
Run: python3 demo-simple-interest-calculator-signature.py
The calculator computes from the numbers given.
"""
# simple-interest-calculator-signature record 1: What A Simple Interest Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
P = 1000
r = 0.05
t = 3
interest_earned = P * r * t
total = P + interest_earned
print(f"Worked example: principal {P}, rate {r}, years {t} — interest earned {fmt(interest_earned)}, total {fmt(total)}.")
print(f"Equation: interest = {P} at rate {r} for {t} years = {fmt(interest_earned)}.")
