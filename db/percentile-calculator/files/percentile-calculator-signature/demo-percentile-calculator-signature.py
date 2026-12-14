"""Demo program for the Percentile Calculator Database (percentile-calculator-signature).
Run: python3 demo-percentile-calculator-signature.py
The calculator computes from the numbers given.
"""
# percentile-calculator-signature record 1: What A Percentile Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
values = [10, 20, 30, 40, 50]
p = 90
def _q(s, t):
    pos = t * (len(s) - 1)
    lo = int(pos)
    hi = min(lo + 1, len(s) - 1)
    frac = pos - lo
    return s[lo] * (1 - frac) + s[hi] * frac
srt = sorted(values)
rank = p / 100 * (len(values) - 1) + 1
value = _q(srt, p / 100)
nearest_rank = srt[max(0, math.ceil(p / 100 * len(srt)) - 1)]
print(f"Worked example: values {values} at percentile {p} — value at the percentile {fmt(value)}, nearest-rank value {fmt(nearest_rank)}, rank position {fmt(rank)}.")
print(f"Equation: value at the percentile = {fmt(value)}.")
