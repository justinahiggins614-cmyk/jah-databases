"""Demo program for the Ratio Calculator + Proportion Calculator Mix Database (ratio-proportion-calculator-signature).
Run: python3 demo-ratio-proportion-calculator-signature.py
The calculator computes from the numbers given.
"""
# ratio-proportion-calculator-signature record 1: What A Ratio Calculator + Proportion Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 2
b = 3
c = 4
ratio_decimal = a / b
fourth_proportional = c * b / a
total_parts = a + b
print(f"Worked example: first term {a}, second term {b} and third term {c} — ratio {fmt(ratio_decimal)}, fourth proportional {fmt(fourth_proportional)}, total parts {fmt(total_parts)}.")
print(f"Equation: ratio = {a} / {b} = {fmt(ratio_decimal)}.")
