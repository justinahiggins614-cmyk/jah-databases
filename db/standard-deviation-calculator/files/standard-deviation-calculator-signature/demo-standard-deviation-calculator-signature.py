"""Demo program for the Standard Deviation Calculator Database (standard-deviation-calculator-signature).
Run: python3 demo-standard-deviation-calculator-signature.py
The calculator computes from the numbers given.
"""
# standard-deviation-calculator-signature record 1: What A Standard Deviation Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
values = [2, 4, 4, 4, 5, 5, 7, 9]
mean = sum(values) / len(values)
population_sd = (sum((v - mean) ** 2 for v in values) / len(values)) ** 0.5
sample_sd = (sum((v - mean) ** 2 for v in values) / (len(values) - 1)) ** 0.5
print(f"Worked example: values {values} — population standard deviation {fmt(population_sd)}, sample standard deviation {fmt(sample_sd)}, mean {fmt(mean)}.")
print(f"Equation: population standard deviation = sqrt(variance) = {fmt(population_sd)}.")
