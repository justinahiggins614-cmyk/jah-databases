"""Demo program for the Volume Integral Calculator Database (volume-integral-calculator-signature).
Run: python3 demo-volume-integral-calculator-signature.py
The calculator computes from the numbers given.
"""
# volume-integral-calculator-signature record 1: What A Volume Integral Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 2
c = 3
d = 4
cube_integral = a / 2 + b / 2 + c / 2 + d
ball_integral = 4 * math.pi * d / 3
average_value = cube_integral
corner_value = a + b + c + d
print(f"Worked example: coefficients {a}, {b}, {c} and {d} — cube integral {fmt(cube_integral)}, ball integral {fmt(ball_integral)}, average value {fmt(average_value)}, corner value {fmt(corner_value)}.")
print(f"Equation: cube integral = {a} / 2 + {b} / 2 + {c} / 2 + {d} = {fmt(cube_integral)}.")
