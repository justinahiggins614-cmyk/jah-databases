"""Demo program for the Line Integral Calculator Database (line-integral-calculator-signature).
Run: python3 demo-line-integral-calculator-signature.py
The calculator computes from the numbers given.
"""
# line-integral-calculator-signature record 1: What A Line Integral Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 2
b = 3
p = 3
q = 4
work_x = a * p * p / 2
work_y = b * q * q / 2
integral = work_x + work_y
path_length = math.sqrt(p * p + q * q)
print(f"Worked example: field strengths {a} and {b} with end point ({p}, {q}) — line integral {fmt(integral)}, x work {fmt(work_x)}, y work {fmt(work_y)}, path length {fmt(path_length)}.")
print(f"Equation: line integral = {fmt(work_x)} + {fmt(work_y)} = {fmt(integral)}.")
