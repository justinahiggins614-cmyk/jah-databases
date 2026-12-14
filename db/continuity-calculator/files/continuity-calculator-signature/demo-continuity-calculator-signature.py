"""Demo program for the Continuity Calculator Database (continuity-calculator-signature).
Run: python3 demo-continuity-calculator-signature.py
The calculator computes from the numbers given.
"""
# continuity-calculator-signature record 1: What A Continuity Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 0
c = 1
d = 1
e = 0
left_limit = a * c + b
right_limit = d * c + e
jump = abs(left_limit - right_limit)
continuous = 1 if jump == 0 else 0
print(f"Worked example: first piece {a} and {b}, join {c}, and second piece {d} and {e} — left limit {fmt(left_limit)}, right limit {fmt(right_limit)}, jump {fmt(jump)}, continuity {fmt(continuous)}.")
print(f"Equation: left limit = {a} x {c} + {b} = {fmt(left_limit)}.")
