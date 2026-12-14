"""Demo program for the Retirement Calculator Database (retirement-calculator-signature).
Run: python3 demo-retirement-calculator-signature.py
The calculator computes from the numbers given.
"""
# retirement-calculator-signature record 1: Retirement, Worked: A Thirty-Year Plan
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
P = 10000
monthly = 500
r = 0.07
age = 35
retire = 65
future_value = (P + monthly * 12 * (retire - age)) if r == 0 else (P * (1 + r) ** (retire - age) + monthly * 12 * (((1 + r) ** (retire - age) - 1) / r))
total_contributed = P + monthly * 12 * (retire - age)
growth = future_value - total_contributed
print(f"Worked example: current savings {P}, monthly saving {monthly}, return {r}, age {age}, retirement age {retire} — future value {fmt(future_value)}, total contributed {fmt(total_contributed)}, growth {fmt(growth)}.")
print(f"Equation: future value = {P} plus {monthly} a month at rate {r} from age {age} to age {retire} = {fmt(future_value)}.")
