"""Demo program for the Inverse Laplace Transform Calculator Database (inverse-laplace-transform-calculator-signature).
Run: python3 demo-inverse-laplace-transform-calculator-signature.py
The calculator computes from the numbers given.
"""
# inverse-laplace-transform-calculator-signature record 1: What An Inverse Laplace Transform Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 2
b = 3
t = 1
exp_part = math.exp(-a * t)
const_part = b
f_value = exp_part + const_part
print(f"Worked example: rate {a}, constant term {b} and time {t} — original function {fmt(f_value)}, exponential part {fmt(exp_part)}, constant part {fmt(const_part)}.")
print(f"Equation: inverse Laplace = e^(-{a} x {t}) + {b} = {fmt(f_value)}.")
