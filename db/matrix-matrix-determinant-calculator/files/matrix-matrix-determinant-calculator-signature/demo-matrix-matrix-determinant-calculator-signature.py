"""Demo program for the Matrix Calculator + Matrix Determinant Calculator Mix Database (matrix-matrix-determinant-calculator-signature).
Run: python3 demo-matrix-matrix-determinant-calculator-signature.py
The calculator computes from the numbers given.
"""
# matrix-matrix-determinant-calculator-signature record 1: What A Matrix Calculator + Matrix Determinant Calculator Mix Is
import math
import datetime
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 2
b = 1
c = 3
d = 4
determinant = a * d - b * c
trace = a + d
matrix_sum = a + b + c + d
frobenius_norm = math.sqrt(a ** 2 + b ** 2 + c ** 2 + d ** 2)
print(f"Worked example: matrix entries {a}, {b}, {c} and {d} — determinant {fmt(determinant)}, trace {fmt(trace)}, sum of entries {fmt(matrix_sum)}, Frobenius norm {fmt(frobenius_norm)}.")
print(f"Equation: determinant = {a} x {d} - {b} x {c} = {fmt(determinant)}.")
