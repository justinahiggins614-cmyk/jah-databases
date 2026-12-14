"""Demo program for the Vector Calculus Calculator Database (vector-calculus-calculator-signature).
Run: python3 demo-vector-calculus-calculator-signature.py
The calculator computes from the numbers given.
"""
# vector-calculus-calculator-signature record 1: What A Vector Calculus Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 2
c = 3
d = 4
x = 1
y = 2
field_x = a * x + b * y
field_y = c * x + d * y
divergence = a + d
curl_z = c - b
magnitude = math.sqrt(field_x * field_x + field_y * field_y)
print(f"Worked example: coefficients {a}, {b}, {c}, {d} and point ({x}, {y}) — divergence {fmt(divergence)}, curl {fmt(curl_z)}, field x {fmt(field_x)}, field y {fmt(field_y)}, magnitude {fmt(magnitude)}.")
print(f"Equation: divergence = {a} + {d} = {fmt(divergence)}.")
