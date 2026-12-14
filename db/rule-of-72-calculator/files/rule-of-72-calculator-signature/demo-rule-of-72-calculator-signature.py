"""Demo program for the Rule of 72 Calculator Database (rule-of-72-calculator-signature).
Run: python3 demo-rule-of-72-calculator-signature.py
The calculator computes from the numbers given.
"""
# rule-of-72-calculator-signature record 1: What A Doubling Rule Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
rate = 6
P = 1000
years = 72 / rate
doubled = 2 * P
print(f"Worked example: annual rate {rate} percent, starting amount {P} — years to double {fmt(years)}, doubled amount {fmt(doubled)}.")
print(f"Equation: years to double = seventy-two over rate {rate} = {fmt(years)}.")
