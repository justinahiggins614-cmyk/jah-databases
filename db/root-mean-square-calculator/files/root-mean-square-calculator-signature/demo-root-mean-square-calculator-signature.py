"""Demo program for the Root Mean Square Calculator Database (root-mean-square-calculator-signature).
Run: python3 demo-root-mean-square-calculator-signature.py
The calculator computes from the numbers given.
"""
# root-mean-square-calculator-signature record 1: What A Root Mean Square Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
values = [3, 4]
mean_square = sum(v * v for v in values) / len(values)
rms = mean_square ** 0.5
print(f"Worked example: values {values} — root mean square {fmt(rms)}, mean square {fmt(mean_square)}.")
print(f"Equation: root mean square = sqrt(mean square) = {fmt(rms)}.")
