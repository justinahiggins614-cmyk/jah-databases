"""Demo program for the Differential Calculus Calculator Database (differential-calculus-calculator-signature).
Run: python3 demo-differential-calculus-calculator-signature.py
The calculator computes from the numbers given.
"""
# differential-calculus-calculator-signature record 1: What A Differential Calculus Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 0
c = 0
d = 0
x = 2
f_value = a * x * x * x + b * x * x + c * x + d
first_derivative = 3 * a * x * x + 2 * b * x + c
second_derivative = 6 * a * x + 2 * b
tangent_intercept = f_value - x * first_derivative
print(f"Worked example: coefficients {a}, {b}, {c}, {d} and point {x} — function value {fmt(f_value)}, first derivative {fmt(first_derivative)}, second derivative {fmt(second_derivative)}, tangent intercept {fmt(tangent_intercept)}.")
print(f"Equation: f' = 3 x {a} x {x}^2 + 2 x {b} x {x} + {c} = {fmt(first_derivative)}.")
