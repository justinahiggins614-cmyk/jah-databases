"""Demo program for the Fraction Calculator + Percentage Calculator Mix Database (fraction-percentage-calculator-signature).
Run: python3 demo-fraction-percentage-calculator-signature.py
The calculator computes from the numbers given.
"""
# fraction-percentage-calculator-signature record 1: What A Fraction Calculator + Percentage Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 3
b = 4
decimal = a / b
percent = decimal * 100
complement = 1 - decimal
print(f"Worked example: numerator {a} and denominator {b} — decimal {fmt(decimal)}, percent {fmt(percent)}, complement {fmt(complement)}.")
print(f"Equation: decimal = {a} / {b} = {fmt(decimal)}.")
