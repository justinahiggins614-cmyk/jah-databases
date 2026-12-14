"""Demo program for the Extrapolation Calculator Database (extrapolation-calculator-signature).
Run: python3 demo-extrapolation-calculator-signature.py
The calculator computes from the numbers given.
"""
# extrapolation-calculator-signature record 1: What An Extrapolation Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
y1 = 1
y2 = 3
x = 2
slope = y2 - y1
intercept = y1
value = intercept + slope * x
value_at_next = intercept + slope * (x + 1)
print(f"Worked example: values {y1} and {y2} at nodes zero and one, and point {x} — slope {fmt(slope)}, intercept {fmt(intercept)}, extrapolated value {fmt(value)}, next value {fmt(value_at_next)}.")
print(f"Equation: extrapolated value = {y1} + ({y2} - {y1}) x {x} = {fmt(value)}.")
