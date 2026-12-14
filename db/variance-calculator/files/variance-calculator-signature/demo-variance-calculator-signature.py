"""Demo program for the Variance Calculator Database (variance-calculator-signature).
Run: python3 demo-variance-calculator-signature.py
The calculator computes from the numbers given.
"""
# variance-calculator-signature record 1: What A Variance Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
values = [2, 4, 4, 4, 5, 5, 7, 9]
mean = sum(values) / len(values)
population_var = sum((v - mean) ** 2 for v in values) / len(values)
sample_var = sum((v - mean) ** 2 for v in values) / (len(values) - 1)
print(f"Worked example: values {values} — population variance {fmt(population_var)}, sample variance {fmt(sample_var)}, mean {fmt(mean)}.")
print(f"Equation: population variance = mean squared deviation = {fmt(population_var)}.")
