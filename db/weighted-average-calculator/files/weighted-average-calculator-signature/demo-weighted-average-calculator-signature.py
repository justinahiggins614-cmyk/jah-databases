"""Demo program for the Weighted Average Calculator Database (weighted-average-calculator-signature).
Run: python3 demo-weighted-average-calculator-signature.py
The calculator computes from the numbers given.
"""
# weighted-average-calculator-signature record 1: What A Weighted Average Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
values = [10, 20, 30]
weights = [1, 2, 3]
weighted_average = sum(v * w for v, w in zip(values, weights)) / sum(weights)
plain_mean = sum(values) / len(values)
print(f"Worked example: values {values} with weights {weights} — weighted average {fmt(weighted_average)}, plain mean {fmt(plain_mean)}.")
print(f"Equation: weighted average = weighted sum / weight sum = {fmt(weighted_average)}.")
