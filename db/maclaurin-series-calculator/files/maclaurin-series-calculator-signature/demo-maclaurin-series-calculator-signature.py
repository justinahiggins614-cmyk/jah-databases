"""Demo program for the Maclaurin Series Calculator Database (maclaurin-series-calculator-signature).
Run: python3 demo-maclaurin-series-calculator-signature.py
The calculator computes from the numbers given.
"""
# maclaurin-series-calculator-signature record 1: What A Maclaurin Series Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
x = 1
term1 = a * x
term3 = -a * a * a * x * x * x / 6
term5 = a ** 5 * x ** 5 / 120
approx = term1 + term3 + term5
exact = math.sin(a * x)
print(f"Worked example: rate {a} and point {x} — first term {fmt(term1)}, third term {fmt(term3)}, fifth term {fmt(term5)}, approximation {fmt(approx)}, exact value {fmt(exact)}.")
print(f"Equation: first term = {a} x {x} = {fmt(term1)}.")
