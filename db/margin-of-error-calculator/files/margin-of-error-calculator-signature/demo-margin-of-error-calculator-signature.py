"""Demo program for the Margin of Error Calculator Database (margin-of-error-calculator-signature).
Run: python3 demo-margin-of-error-calculator-signature.py
The calculator computes from the numbers given.
"""
# margin-of-error-calculator-signature record 1: What A Margin of Error Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
z = 1.96
sd = 15
n = 25
se = sd / math.sqrt(n)
margin_of_error = z * se
print(f"Worked example: z-score {z}, standard deviation {sd} and sample size {n} — margin of error {fmt(margin_of_error)}.")
print(f"Equation: margin of error = {z} x {sd} / sqrt({n}) = {fmt(margin_of_error)}.")
