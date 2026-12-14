"""Demo program for the Range Calculator Database (range-calculator).
Run: python3 demo-range-calculator.py
The calculator computes from the numbers given.
"""
# range-calculator record 1: What A Range Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
values = [3, 7, 2, 9, 5]
minimum = min(values)
maximum = max(values)
range = max(values) - min(values)
print(f"Worked example: values {values} — minimum {fmt(minimum)}, maximum {fmt(maximum)}, range {fmt(range)}.")
print(f"Equation: range = maximum - minimum = {fmt(range)}.")
