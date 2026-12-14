"""Demo program for the Indefinite Integral Calculator Database (indefinite-integral-calculator-signature).
Run: python3 demo-indefinite-integral-calculator-signature.py
The calculator computes from the numbers given.
"""
# indefinite-integral-calculator-signature record 1: What An Indefinite Integral Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 4
b = 3
c = 2
d = 1
x = 1
coeff4 = a / 4
coeff3 = b / 3
coeff2 = c / 2
f_value = coeff4 * x * x * x * x + coeff3 * x * x * x + coeff2 * x * x + d * x
print(f"Worked example: coefficients {a}, {b}, {c}, and {d} at point {x} — fourth-power coefficient {fmt(coeff4)}, cube coefficient {fmt(coeff3)}, square coefficient {fmt(coeff2)}, antiderivative value {fmt(f_value)}.")
print(f"Equation: antiderivative value = {fmt(coeff4)} x {x}^4 + {fmt(coeff3)} x {x}^3 + {fmt(coeff2)} x {x}^2 + {d} x {x} = {fmt(f_value)}.")
