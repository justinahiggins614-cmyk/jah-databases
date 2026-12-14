"""Demo program for the Standard Error Calculator Database (standard-error-calculator-signature).
Run: python3 demo-standard-error-calculator-signature.py
The calculator computes from the numbers given.
"""
# standard-error-calculator-signature record 1: What A Standard Error Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
values = [2, 4, 4, 4, 5, 5, 7, 9]
mean = sum(values) / len(values)
sample_sd = (sum((v - mean) ** 2 for v in values) / (len(values) - 1)) ** 0.5
standard_error = sample_sd / (len(values) ** 0.5)
print(f"Worked example: values {values} — standard error {fmt(standard_error)}, sample standard deviation {fmt(sample_sd)}, mean {fmt(mean)}.")
print(f"Equation: standard error = sample standard deviation / sqrt(count) = {fmt(standard_error)}.")
