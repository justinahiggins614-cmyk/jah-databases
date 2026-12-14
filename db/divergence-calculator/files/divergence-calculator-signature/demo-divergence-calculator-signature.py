"""Demo program for the Divergence Calculator Database (divergence-calculator-signature).
Run: python3 demo-divergence-calculator-signature.py
The calculator computes from the numbers given.
"""
# divergence-calculator-signature record 1: What A Divergence Calculator Is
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
z = 3
divergence = 2 * a * x + 2 * d * y + e
field_x = a * x * x + b * y
field_y = c * x + d * y * y
field_z = e * z
magnitude = math.sqrt(field_x * field_x + field_y * field_y + field_z * field_z)
print(f"Worked example: coefficients {a}, {b}, {c}, {d}, {e} and point ({x}, {y}, {z}) — divergence {fmt(divergence)}, field x {fmt(field_x)}, field y {fmt(field_y)}, field z {fmt(field_z)}, magnitude {fmt(magnitude)}.")
print(f"Equation: divergence = 2 x {a} x {x} + 2 x {d} x {y} + {e} = {fmt(divergence)}.")
