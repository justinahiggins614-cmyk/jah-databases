"""Demo program for the Regression Calculator Database (regression-calculator-signature).
Run: python3 demo-regression-calculator-signature.py
The calculator computes from the numbers given.
"""
# regression-calculator-signature record 1: What A Regression Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
x1 = 1
y1 = 1
x2 = 2
y2 = 2
x3 = 3
y3 = 3
x4 = 4
y4 = 4
_xbar = (x1 + x2 + x3 + x4) / 4
_ybar = (y1 + y2 + y3 + y4) / 4
_sxx = (x1 - _xbar) ** 2 + (x2 - _xbar) ** 2 + (x3 - _xbar) ** 2 + (x4 - _xbar) ** 2
_sxy = (x1 - _xbar) * (y1 - _ybar) + (x2 - _xbar) * (y2 - _ybar) + (x3 - _xbar) * (y3 - _ybar) + (x4 - _xbar) * (y4 - _ybar)
_syy = (y1 - _ybar) ** 2 + (y2 - _ybar) ** 2 + (y3 - _ybar) ** 2 + (y4 - _ybar) ** 2
slope = _sxy / _sxx
intercept = _ybar - slope * _xbar
r = _sxy / math.sqrt(_sxx * _syy)
print(f"Worked example: x values {x1}, {x2}, {x3}, {x4} and y values {y1}, {y2}, {y3}, {y4} — slope {fmt(slope)}, intercept {fmt(intercept)}, correlation {fmt(r)}.")
print(f"Equation: slope = sum of cross products / sum of squared x deviations = {fmt(slope)}.")
