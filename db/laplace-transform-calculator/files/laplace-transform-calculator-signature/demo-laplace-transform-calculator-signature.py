"""Demo program for the Laplace Transform Calculator Database (laplace-transform-calculator-signature).
Run: python3 demo-laplace-transform-calculator-signature.py
The calculator computes from the numbers given.
"""
# laplace-transform-calculator-signature record 1: What A Laplace Transform Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 2
b = 3
c = 4
s_value = a + c
laplace_e = 1 / c
laplace_const = b / s_value
laplace_total = laplace_e + laplace_const
print(f"Worked example: rate {a}, constant term {b} and margin {c} — exponential part {fmt(laplace_e)}, constant part {fmt(laplace_const)}, total transform {fmt(laplace_total)}, evaluation point {fmt(s_value)}.")
print(f"Equation: Laplace of e^({a} t) + {b} at s = {fmt(s_value)} = {fmt(laplace_total)}.")
