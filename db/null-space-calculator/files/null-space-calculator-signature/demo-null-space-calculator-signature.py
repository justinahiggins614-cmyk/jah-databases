"""Demo program for the Null Space Calculator Database (null-space-calculator-signature).
Run: python3 demo-null-space-calculator-signature.py
The calculator computes from the numbers given.
"""
# null-space-calculator-signature record 1: What A Null Space Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 2
c = 3
d = 4
e = 5
f = 6
n1 = b * f - c * e
n2 = c * d - a * f
n3 = a * e - b * d
rank_two = 1 if (n1 != 0 or n2 != 0 or n3 != 0) else 0
check_row1 = a * n1 + b * n2 + c * n3
check_row2 = d * n1 + e * n2 + f * n3
print(f"Worked example: matrix [[{a}, {b}, {c}], [{d}, {e}, {f}]] — first component {fmt(n1)}, second component {fmt(n2)}, third component {fmt(n3)}, rank-two indicator {fmt(rank_two)}, first check {fmt(check_row1)}, second check {fmt(check_row2)}.")
print(f"Equation: null vector = ({fmt(n1)}, {fmt(n2)}, {fmt(n3)}).")
