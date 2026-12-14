"""Demo program for the Half-Life Calculator Database (half-life-calculator-signature).
Run: python3 demo-half-life-calculator-signature.py
The calculator computes from the numbers given.
"""
# half-life-calculator-signature record 1: What A Half-Life Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: remaining = starting amount x (1/2)^(elapsed time / half-life).")
N0 = 100
t = 10
hl = 10
remaining = N0 * 0.5 ** (t / hl)
fraction = 0.5 ** (t / hl)
decayed = N0 - remaining
print(f"Worked example: starting amount {N0}, elapsed time {t} and half-life {hl} — remaining amount {fmt(remaining)}, fraction remaining {fmt(fraction)}, decayed amount {fmt(decayed)}.")
print(f"Equation: remaining = {N0} x (1/2)^({t} / {hl}) = {fmt(remaining)}.")
