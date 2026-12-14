"""Demo program for the Approximation Calculator Database (approximation-calculator-signature).
Run: python3 demo-approximation-calculator-signature.py
The calculator computes from the numbers given.
"""
# approximation-calculator-signature record 1: What An Approximation Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
x = 0.5
taylor3 = 1 + a * x + (a * x) ** 2 / 2 + (a * x) ** 3 / 6
true_value = math.exp(a * x)
abs_error = abs(true_value - taylor3)
rel_error = abs_error / true_value
print(f"Worked example: coefficient {a} and point {x} — Taylor approximation {fmt(taylor3)}, true value {fmt(true_value)}, absolute error {fmt(abs_error)}, relative error {fmt(rel_error)}.")
print(f"Equation: Taylor = 1 + {a} x {x} + ({a} x {x})^2 / 2 + ({a} x {x})^3 / 6 = {fmt(taylor3)}.")
