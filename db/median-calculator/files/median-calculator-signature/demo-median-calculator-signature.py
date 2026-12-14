"""Demo program for the Median Calculator Database (median-calculator-signature).
Run: python3 demo-median-calculator-signature.py
The calculator computes from the numbers given.
"""
# median-calculator-signature record 1: What A Median Calculator Is
import math
import statistics
def fmt(v):
    if isinstance(v, list):
        return ", ".join(fmt(x) for x in v)
    return f"{v:.5f}" if isinstance(v, float) else str(v)
values = [4, 8, 15, 16, 23]
median = (lambda s: s[len(s) // 2] if len(s) % 2 else (s[len(s) // 2 - 1] + s[len(s) // 2]) / 2)(sorted(values))
print(f"Worked example: values {fmt(values)} — median {fmt(median)}.")
print(f"Equation: median = median of {fmt(values)} = {fmt(median)}.")
