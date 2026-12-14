"""Demo program for the Numerical Analysis Calculator Database (numerical-analysis-calculator-signature).
Run: python3 demo-numerical-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# numerical-analysis-calculator-signature record 1: What A Numerical Analysis Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 0
c = -4
x0 = 3
lo = 1
hi = 3
f_at_x0 = a * x0 * x0 + b * x0 + c
derivative_at_x0 = 2 * a * x0 + b
newton_next = x0 - f_at_x0 / derivative_at_x0
midpoint = (lo + hi) / 2
f_at_midpoint = a * midpoint * midpoint + b * midpoint + c
print(f"Worked example: coefficients {a}, {b}, {c}, start {x0} and bracket [{lo}, {hi}] — function at the start {fmt(f_at_x0)}, derivative at the start {fmt(derivative_at_x0)}, Newton next point {fmt(newton_next)}, midpoint {fmt(midpoint)}, function at the midpoint {fmt(f_at_midpoint)}.")
print(f"Equation: Newton step = {x0} - {fmt(f_at_x0)} / {fmt(derivative_at_x0)} = {fmt(newton_next)}.")
