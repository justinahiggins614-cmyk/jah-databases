"""Demo program for the Love Calculator Database (love-calculator-signature).
Run: python3 demo-love-calculator-signature.py
The calculator computes from the numbers given.
"""
# love-calculator-signature record 1: What A Love Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _gcd(a, b):
    a, b = abs(int(a)), abs(int(b))
    while b:
        a, b = b, a % b
    return a
a = 5
b = 4
score = int((a * 31 + b * 17 + a * b * 3) % 101)
combined = a + b
difference = abs(a - b)
print(f"Worked example: first name {a} letters and second name {b} letters — compatibility score {fmt(score)} out of 100, combined letters {fmt(combined)}, difference in letters {fmt(difference)}.")
print(f"Equation: compatibility score = ({a} x 31 + {b} x 17 + {a} x {b} x 3) wrapped to 100 = {fmt(score)}.")
