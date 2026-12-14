"""Demo program for the Jacobian Calculator Database (jacobian-calculator-signature).
Run: python3 demo-jacobian-calculator-signature.py
The calculator computes from the numbers given.
"""
# jacobian-calculator-signature record 1: What A Jacobian Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 2
c = 3
d = 4
x = 1
y = 2
j11 = 2 * a * x
j12 = b
j21 = c
j22 = 2 * d * y
determinant = j11 * j22 - j12 * j21
print(f"Worked example: coefficients {a}, {b}, {c}, {d} and point ({x}, {y}) — first entry {fmt(j11)}, second entry {fmt(j12)}, third entry {fmt(j21)}, fourth entry {fmt(j22)}, determinant {fmt(determinant)}.")
print(f"Equation: Jacobian determinant = {fmt(j11)} x {fmt(j22)} - {fmt(j12)} x {fmt(j21)} = {fmt(determinant)}.")
