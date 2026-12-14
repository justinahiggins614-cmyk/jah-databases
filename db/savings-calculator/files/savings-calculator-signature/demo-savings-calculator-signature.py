"""Demo program for the Savings Calculator Database (savings-calculator-signature).
Run: python3 demo-savings-calculator-signature.py
The calculator computes from the numbers given.
"""
# savings-calculator-signature record 1: What A Savings Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
P = 1000
d = 100
r = 0.05
t = 10
future_value = (P + d * 12 * t) if r == 0 else (P * (1 + r / 12) ** (12 * t) + d * (((1 + r / 12) ** (12 * t) - 1) / (r / 12)))
total_deposits = P + d * 12 * t
interest_earned = future_value - total_deposits
print(f"Worked example: starting amount {P}, monthly deposit {d}, rate {r}, years {t} — future value {fmt(future_value)}, total deposits {fmt(total_deposits)}, interest earned {fmt(interest_earned)}.")
print(f"Equation: future value = {P} plus {d} a month at rate {r} for {t} years = {fmt(future_value)}.")
