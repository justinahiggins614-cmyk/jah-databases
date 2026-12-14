"""Demo program for the Derivative Calculator + Integral Calculator Mix Database (derivative-integral-calculator-signature).
Run: python3 demo-derivative-integral-calculator-signature.py
The calculator computes from the numbers given.
"""
# derivative-integral-calculator-signature record 1: What A Derivative Calculator + Integral Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 2
b = 3
c = 1
x = 2
derivative = 2 * a * x + b
integral = a * x ** 3 / 3 + b * x ** 2 / 2 + c * x
function_value = a * x ** 2 + b * x + c
print(f"Worked example: first coefficient {a}, second coefficient {b}, constant term {c} and point {x} — derivative {fmt(derivative)}, integral {fmt(integral)}, function value {fmt(function_value)}.")
print(f"Equation: derivative = 2 x {a} x {x} + {b} = {fmt(derivative)}.")
