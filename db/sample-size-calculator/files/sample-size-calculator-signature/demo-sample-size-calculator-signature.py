"""Demo program for the Sample Size Calculator Database (sample-size-calculator-signature).
Run: python3 demo-sample-size-calculator-signature.py
The calculator computes from the numbers given.
"""
# sample-size-calculator-signature record 1: What A Sample Size Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
z = 1.96
p = 0.5
E = 0.05
sample_size = math.ceil(z * z * p * (1 - p) / (E * E))
print(f"Worked example: z-score {z}, proportion {p} and margin of error {E} — sample size {fmt(sample_size)}.")
print(f"Equation: sample size = ceil({z}^2 x {p} x (1 - {p}) / {E}^2) = {fmt(sample_size)}.")
