"""Demo program for the IRA Calculator Database (ira-calculator-signature).
Run: python3 demo-ira-calculator-signature.py
The calculator computes from the numbers given.
"""
# ira-calculator-signature record 1: What An Individual Retirement Account Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
contrib = 7000
years = 30
r = 0.07
future_value = (contrib * years) if r == 0 else (contrib * (((1 + r) ** years - 1) / r))
total_contributed = contrib * years
growth = future_value - total_contributed
print(f"Worked example: yearly contribution {contrib}, years {years}, return {r} — future value {fmt(future_value)}, total contributed {fmt(total_contributed)}, growth {fmt(growth)}.")
print(f"Equation: future value = {contrib} a year for {years} years at rate {r} = {fmt(future_value)}.")
