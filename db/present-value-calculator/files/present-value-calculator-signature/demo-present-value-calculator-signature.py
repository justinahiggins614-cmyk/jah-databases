"""Demo program for the Present Value Calculator Database (present-value-calculator-signature).
Run: python3 demo-present-value-calculator-signature.py
The calculator computes from the numbers given.
"""
# present-value-calculator-signature record 1: What A Present Value Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
fv = 10000
rate = 0.05
years = 10
discount_factor = 1 / (1 + rate) ** years
present_value = fv * discount_factor
print(f"Worked example: future value {fv} at rate {rate} for {years} years — present value {fmt(present_value)}, discount factor {fmt(discount_factor)}.")
print(f"Equation: present value = {fv} / (1 + {rate})^{years} = {fmt(present_value)}.")
