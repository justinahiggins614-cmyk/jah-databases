"""Demo program for the Curl Calculator Database (curl-calculator-signature).
Run: python3 demo-curl-calculator-signature.py
The calculator computes from the numbers given.
"""
# curl-calculator-signature record 1: What A Curl Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 2
c = 3
d = 4
e = 5
f = 6
x = 1
y = 2
z = 3
curl_x = f - c
curl_y = b - e
curl_z = d - a
curl_magnitude = math.sqrt(curl_x * curl_x + curl_y * curl_y + curl_z * curl_z)
field_x = a * y + b * z
field_y = c * z + d * x
field_z = e * x + f * y
print(f"Worked example: coefficients {a}, {b}, {c}, {d}, {e}, {f} and point ({x}, {y}, {z}) — curl x {fmt(curl_x)}, curl y {fmt(curl_y)}, curl z {fmt(curl_z)}, curl magnitude {fmt(curl_magnitude)}, field x {fmt(field_x)}, field y {fmt(field_y)}, field z {fmt(field_z)}.")
print(f"Equation: curl = ({f} - {c}, {b} - {e}, {d} - {a}) = ({fmt(curl_x)}, {fmt(curl_y)}, {fmt(curl_z)}).")
