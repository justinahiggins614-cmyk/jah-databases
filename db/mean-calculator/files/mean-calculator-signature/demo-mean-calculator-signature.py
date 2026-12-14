"""Demo program for the Mean Calculator Database (mean-calculator-signature).
Run: python3 demo-mean-calculator-signature.py
The calculator computes from the numbers given.
"""
# mean-calculator-signature record 1: What A Mean Calculator Is
import math
import statistics
def fmt(v):
    if isinstance(v, list):
        return ", ".join(fmt(x) for x in v)
    return f"{v:.5f}" if isinstance(v, float) else str(v)
values = [4, 8, 15, 16, 23]
mean = sum(values) / len(values)
print(f"Worked example: values {fmt(values)} — mean {fmt(mean)}.")
print(f"Equation: mean = mean of {fmt(values)} = {fmt(mean)}.")
