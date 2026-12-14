"""Demo program for the Ordinary Differential Equation Calculator Database (ordinary-differential-equation-calculator-signature).
Run: python3 demo-ordinary-differential-equation-calculator-signature.py
The calculator computes from the numbers given.
"""
# ordinary-differential-equation-calculator-signature record 1: What An Ordinary Differential Equation Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 2
b = 1
y0 = 3
t = 1
exp_factor = math.exp(-a * t)
particular = (b / a) * (1 - exp_factor) if a != 0 else b * t
y_value = y0 * exp_factor + particular
print(f"Worked example: rate {a}, forcing {b}, initial value {y0} and time {t} — solution {fmt(y_value)}, exponential factor {fmt(exp_factor)}, forcing part {fmt(particular)}.")
print(f"Equation: y = {y0} x exp(-{a} x {t}) + {fmt(particular)} = {fmt(y_value)}.")
