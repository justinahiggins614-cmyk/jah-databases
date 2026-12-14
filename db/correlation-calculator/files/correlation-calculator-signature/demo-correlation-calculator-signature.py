"""Demo program for the Correlation Calculator Database (correlation-calculator-signature).
Run: python3 demo-correlation-calculator-signature.py
The calculator computes from the numbers given.
"""
# correlation-calculator-signature record 1: What A Correlation Calculator Is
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
r = _sxy / math.sqrt(_sxx * _syy)
covariance = _sxy / 3
slope = _sxy / _sxx
print(f"Worked example: x values {x1}, {x2}, {x3}, {x4} and y values {y1}, {y2}, {y3}, {y4} — correlation {fmt(r)}, covariance {fmt(covariance)}, slope {fmt(slope)}.")
print(f"Equation: correlation = sum of cross products / square root of (sum of squared x deviations x sum of squared y deviations) = {fmt(r)}.")
