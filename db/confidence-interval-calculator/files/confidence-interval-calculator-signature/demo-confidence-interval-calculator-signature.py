"""Demo program for the Confidence Interval Calculator Database (confidence-interval-calculator-signature).
Run: python3 demo-confidence-interval-calculator-signature.py
The calculator computes from the numbers given.
"""
# confidence-interval-calculator-signature record 1: What A Confidence Interval Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
mean = 100
sd = 15
n = 25
z = 1.96
se = sd / math.sqrt(n)
margin_of_error = z * se
lower_bound = mean - margin_of_error
upper_bound = mean + margin_of_error
print(f"Worked example: mean {mean}, standard deviation {sd}, sample size {n} and z-score {z} — margin of error {fmt(margin_of_error)}, lower bound {fmt(lower_bound)}, upper bound {fmt(upper_bound)}.")
print(f"Equation: margin of error = {z} x {sd} / sqrt({n}) = {fmt(margin_of_error)}.")
