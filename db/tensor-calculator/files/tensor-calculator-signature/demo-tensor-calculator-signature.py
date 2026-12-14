"""Demo program for the Tensor Calculator Database (tensor-calculator-signature).
Run: python3 demo-tensor-calculator-signature.py
The calculator computes from the numbers given.
"""
# tensor-calculator-signature record 1: What A Tensor Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 2
c = 3
d = 4
trace = a + d
determinant = a * d - b * c
frobenius_norm = math.sqrt(a * a + b * b + c * c + d * d)
trace_of_square = a * a + 2 * b * c + d * d
print(f"Worked example: tensor [[{a}, {b}], [{c}, {d}]] — trace {fmt(trace)}, determinant {fmt(determinant)}, Frobenius norm {fmt(frobenius_norm)}, trace of the square {fmt(trace_of_square)}.")
print(f"Equation: determinant = {a} x {d} - {b} x {c} = {fmt(determinant)}.")
