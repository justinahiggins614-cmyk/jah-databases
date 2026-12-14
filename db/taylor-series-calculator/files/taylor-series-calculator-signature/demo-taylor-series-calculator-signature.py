"""Demo program for the Taylor Series Calculator Database (taylor-series-calculator-signature).
Run: python3 demo-taylor-series-calculator-signature.py
The calculator computes from the numbers given.
"""
# taylor-series-calculator-signature record 1: What A Taylor Series Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
c = 0
x = 1
coeff0 = math.sin(a * c)
coeff1 = a * math.cos(a * c)
coeff2 = -a * a * math.sin(a * c) / 2
coeff3 = -a * a * a * math.cos(a * c) / 6
approx = coeff0 + coeff1 * (x - c) + coeff2 * (x - c) * (x - c) + coeff3 * (x - c) * (x - c) * (x - c)
exact = math.sin(a * x)
print(f"Worked example: rate {a}, centre {c}, and point {x} — first coefficient {fmt(coeff0)}, second coefficient {fmt(coeff1)}, third coefficient {fmt(coeff2)}, fourth coefficient {fmt(coeff3)}, approximation {fmt(approx)}, exact value {fmt(exact)}.")
print(f"Equation: first coefficient = sin({a} x {c}) = {fmt(coeff0)}.")
