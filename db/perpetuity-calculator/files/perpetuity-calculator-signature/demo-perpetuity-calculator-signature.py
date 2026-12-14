"""Demo program for the Perpetuity Calculator Database (perpetuity-calculator-signature).
Run: python3 demo-perpetuity-calculator-signature.py
The calculator computes from the numbers given.
"""
# perpetuity-calculator-signature record 1: What A Perpetuity Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
payment = 1000
rate = 0.08
growth = 0.03
present_value = payment / (rate - growth)
present_value_no_growth = payment / rate
print(f"Worked example: annual payment {payment} at rate {rate} with growth {growth} — present value {fmt(present_value)}, present value without growth {fmt(present_value_no_growth)}.")
print(f"Equation: present value = {payment} / ({rate} - {growth}) = {fmt(present_value)}.")
