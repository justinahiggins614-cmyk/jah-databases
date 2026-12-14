"""Demo program for the Investment Return Calculator Database (investment-return-calculator-signature).
Run: python3 demo-investment-return-calculator-signature.py
The calculator computes from the numbers given.
"""
# investment-return-calculator-signature record 1: What An Investment Return Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
P = 10000
r = 0.08
t = 10
future_value = P * (1 + r) ** t
gain = future_value - P
print(f"Worked example: starting amount {P}, return {r}, years {t} — future value {fmt(future_value)}, gain {fmt(gain)}.")
print(f"Equation: future value = {P} at rate {r} for {t} years = {fmt(future_value)}.")
