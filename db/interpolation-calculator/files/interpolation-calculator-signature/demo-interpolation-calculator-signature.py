"""Demo program for the Interpolation Calculator Database (interpolation-calculator-signature).
Run: python3 demo-interpolation-calculator-signature.py
The calculator computes from the numbers given.
"""
# interpolation-calculator-signature record 1: What An Interpolation Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
y1 = 1
y2 = 2
y3 = 3
x = 0.5
L1 = (x - 1) * (x - 2) / 2
L2 = -x * (x - 2)
L3 = x * (x - 1) / 2
value = y1 * L1 + y2 * L2 + y3 * L3
print(f"Worked example: values {y1}, {y2}, {y3} at nodes zero, one and two, and point {x} — first basis {fmt(L1)}, second basis {fmt(L2)}, third basis {fmt(L3)}, interpolated value {fmt(value)}.")
print(f"Equation: interpolated value = {y1} x {fmt(L1)} + {y2} x {fmt(L2)} + {y3} x {fmt(L3)} = {fmt(value)}.")
