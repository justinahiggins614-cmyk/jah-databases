"""Demo program for the 401k Calculator Database (401k-calculator-signature).
Run: python3 demo-401k-calculator-signature.py
The calculator computes from the numbers given.
"""
# 401k-calculator-signature record 1: What A Workplace Retirement Plan Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
salary = 80000
contrib = 0.1
match = 0.05
years = 30
r = 0.07
annual_contribution = salary * (contrib + match)
future_value = (annual_contribution * years) if r == 0 else (annual_contribution * (((1 + r) ** years - 1) / r))
total_contributed = annual_contribution * years
growth = future_value - total_contributed
print(f"Worked example: yearly salary {salary}, contribution rate {contrib}, match rate {match}, years {years}, return {r} — future value {fmt(future_value)}, yearly contribution {fmt(annual_contribution)}, total contributed {fmt(total_contributed)}, growth {fmt(growth)}.")
print(f"Equation: future value = {salary} at {contrib} plus match {match} for {years} years at rate {r} = {fmt(future_value)}.")
