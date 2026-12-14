"""Demo program for the Mode Calculator Database (mode-calculator-signature).
Run: python3 demo-mode-calculator-signature.py
The calculator computes from the numbers given.
"""
# mode-calculator-signature record 1: What A Mode Calculator Is
import math
import statistics
def fmt(v):
    if isinstance(v, list):
        return ", ".join(fmt(x) for x in v)
    return f"{v:.5f}" if isinstance(v, float) else str(v)
values = [4, 8, 8, 15, 16]
mode = max(values, key=values.count)
print(f"Worked example: values {fmt(values)} — mode {fmt(mode)}.")
print(f"Equation: mode = mode of {fmt(values)} = {fmt(mode)}.")
