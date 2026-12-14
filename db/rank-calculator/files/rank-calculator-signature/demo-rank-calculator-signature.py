"""Demo program for the Rank Calculator Database (rank-calculator-signature).
Run: python3 demo-rank-calculator-signature.py
The calculator computes from the numbers given.
"""
# rank-calculator-signature record 1: What A Rank Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def rank2x3(a, b, c, d, e, f):
    m1 = a * e - b * d
    m2 = a * f - c * d
    m3 = b * f - c * e
    if m1 != 0 or m2 != 0 or m3 != 0:
        return 2
    if a != 0 or b != 0 or c != 0 or d != 0 or e != 0 or f != 0:
        return 1
    return 0
a = 1
b = 2
c = 3
d = 4
e = 5
f = 6
minor1 = a * e - b * d
minor2 = a * f - c * d
minor3 = b * f - c * e
rank = rank2x3(a, b, c, d, e, f)
print(f"Worked example: matrix [[{a}, {b}, {c}], [{d}, {e}, {f}]] — rank {fmt(rank)}, first minor {fmt(minor1)}, second minor {fmt(minor2)}, third minor {fmt(minor3)}.")
print(f"Equation: rank from minors {fmt(minor1)}, {fmt(minor2)}, {fmt(minor3)} = {fmt(rank)}.")
