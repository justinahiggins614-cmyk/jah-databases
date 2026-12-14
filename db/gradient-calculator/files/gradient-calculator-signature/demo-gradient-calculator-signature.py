"""Demo program for the Gradient Calculator Database (gradient-calculator-signature).
Run: python3 demo-gradient-calculator-signature.py
The calculator computes from the numbers given.
"""
# gradient-calculator-signature record 1: What A Gradient Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 2
c = 3
d = 4
e = 5
x = 1
y = 2
f_value = a * x * x + b * x * y + c * y * y + d * x + e * y
grad_x = 2 * a * x + b * y + d
grad_y = b * x + 2 * c * y + e
grad_magnitude = math.sqrt(grad_x * grad_x + grad_y * grad_y)
print(f"Worked example: coefficients {a}, {b}, {c}, {d}, {e} and point ({x}, {y}) — function value {fmt(f_value)}, gradient x {fmt(grad_x)}, gradient y {fmt(grad_y)}, gradient magnitude {fmt(grad_magnitude)}.")
print(f"Equation: gradient x = 2 x {a} x {x} + {b} x {y} + {d} = {fmt(grad_x)}.")
