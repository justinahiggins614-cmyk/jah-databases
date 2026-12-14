"""Demo program for the Mean Calculator + Median Calculator Mix Database (mean-median-calculator-signature).
Run: python3 demo-mean-median-calculator-signature.py
The calculator computes from the numbers given.
"""
# mean-median-calculator-signature record 1: What A Mean Calculator + Median Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
v1 = 2
v2 = 4
v3 = 6
v4 = 8
v5 = 10
total = v1 + v2 + v3 + v4 + v5
mean = total / 5
median = sorted([v1, v2, v3, v4, v5])[2]
range_value = max(v1, v2, v3, v4, v5) - min(v1, v2, v3, v4, v5)
print(f"Worked example: numbers {v1}, {v2}, {v3}, {v4} and {v5} — mean {fmt(mean)}, median {fmt(median)}, total {fmt(total)}, range {fmt(range_value)}.")
print(f"Equation: mean = ({v1} + {v2} + {v3} + {v4} + {v5}) / 5 = {fmt(mean)}.")
