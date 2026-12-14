"""Demo program for the Compound Growth Calculator Database (compound-growth-calculator-signature).
Run: python3 demo-compound-growth-calculator-signature.py
The calculator computes from the numbers given.
"""
# compound-growth-calculator-signature record 1: What A Compound Growth Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
P = 1000
r = 0.05
n = 10
future_value = P * (1 + r) ** n
growth = future_value - P
return_percent = 0.0 if P == 0 else (future_value / P - 1) * 100
print(f"Worked example: principal {P}, rate {r} and years {n} — future value {fmt(future_value)}, growth {fmt(growth)}, total return {fmt(return_percent)} percent.")
print(f"Equation: future value = {P} x (1 + {r})^{n} = {fmt(future_value)}.")
