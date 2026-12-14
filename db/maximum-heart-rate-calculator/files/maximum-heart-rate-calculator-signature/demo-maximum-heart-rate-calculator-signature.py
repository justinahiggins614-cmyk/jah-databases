"""Demo program for the Maximum Heart Rate Calculator Database (maximum-heart-rate-calculator-signature).
Run: python3 demo-maximum-heart-rate-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# maximum-heart-rate-calculator-signature record 1: What A Maximum Heart Rate Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
age = 40
fox = 220 - age
tanaka = 208 - 0.7 * age
gelish = 207 - 0.7 * age
print(f"Worked example: age {age} — Fox maximum {fmt(fox)}, Tanaka maximum {fmt(tanaka)}, Gelish maximum {fmt(gelish)}.")
print('Equation: Fox maximum = 220 - 40 = 180.')
