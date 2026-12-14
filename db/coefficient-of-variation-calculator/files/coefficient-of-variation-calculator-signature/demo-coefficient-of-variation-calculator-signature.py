"""Demo program for the Coefficient of Variation Calculator Database (coefficient-of-variation-calculator-signature).
Run: python3 demo-coefficient-of-variation-calculator-signature.py
The calculator computes from the numbers given.
"""
# coefficient-of-variation-calculator-signature record 1: What A Coefficient of Variation Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
values = [10, 20, 30, 40, 50]
mean = sum(values) / len(values)
sample_sd = (sum((v - mean) ** 2 for v in values) / (len(values) - 1)) ** 0.5
cv = 100 * sample_sd / mean
print(f"Worked example: values {values} — mean {fmt(mean)}, sample standard deviation {fmt(sample_sd)}, coefficient of variation {fmt(cv)} percent.")
print(f"Equation: coefficient of variation = 100 x sample standard deviation / mean = {fmt(cv)}.")
