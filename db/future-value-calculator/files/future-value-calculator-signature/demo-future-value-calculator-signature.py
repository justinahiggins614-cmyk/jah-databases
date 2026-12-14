"""Demo program for the Future Value Calculator Database (future-value-calculator-signature).
Run: python3 demo-future-value-calculator-signature.py
The calculator computes from the numbers given.
"""
# future-value-calculator-signature record 1: What A Future Value Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
pv = 10000
rate = 0.05
years = 10
future_value = pv * (1 + rate) ** years
interest_earned = future_value - pv
print(f"Worked example: present value {pv} at rate {rate} for {years} years — future value {fmt(future_value)}, interest earned {fmt(interest_earned)}.")
print(f"Equation: future value = {pv} x (1 + {rate})^{years} = {fmt(future_value)}.")
