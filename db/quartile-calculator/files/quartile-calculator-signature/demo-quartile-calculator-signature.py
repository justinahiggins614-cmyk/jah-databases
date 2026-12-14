"""Demo program for the Quartile Calculator Database (quartile-calculator-signature).
Run: python3 demo-quartile-calculator-signature.py
The calculator computes from the numbers given.
"""
# quartile-calculator-signature record 1: What A Quartile Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
values = [1, 2, 3, 4, 5, 6, 7, 8]
def _q(s, t):
    pos = t * (len(s) - 1)
    lo = int(pos)
    hi = min(lo + 1, len(s) - 1)
    frac = pos - lo
    return s[lo] * (1 - frac) + s[hi] * frac
srt = sorted(values)
q1 = _q(srt, 0.25)
median = _q(srt, 0.5)
q3 = _q(srt, 0.75)
iqr = q3 - q1
print(f"Worked example: values {values} — first quartile {fmt(q1)}, median {fmt(median)}, third quartile {fmt(q3)}, interquartile range {fmt(iqr)}.")
print(f"Equation: interquartile range = third quartile - first quartile = {fmt(iqr)}.")
