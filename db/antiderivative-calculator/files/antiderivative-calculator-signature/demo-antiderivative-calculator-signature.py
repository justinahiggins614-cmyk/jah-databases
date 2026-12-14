"""Demo program for the Antiderivative Calculator Database (antiderivative-calculator-signature).
Run: python3 demo-antiderivative-calculator-signature.py
The calculator computes from the numbers given.
"""
# antiderivative-calculator-signature record 1: What An Antiderivative Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 3
b = 2
c = 1
x = 2
coeff3 = a / 3
coeff2 = b / 2
coeff1 = c
f_value = coeff3 * x * x * x + coeff2 * x * x + coeff1 * x
print(f"Worked example: coefficients {a}, {b}, and {c} at point {x} — cube coefficient {fmt(coeff3)}, square coefficient {fmt(coeff2)}, plain coefficient {fmt(coeff1)}, antiderivative value {fmt(f_value)}.")
print(f"Equation: antiderivative value = {fmt(coeff3)} x {x}^3 + {fmt(coeff2)} x {x}^2 + {fmt(coeff1)} x {x} = {fmt(f_value)}.")
