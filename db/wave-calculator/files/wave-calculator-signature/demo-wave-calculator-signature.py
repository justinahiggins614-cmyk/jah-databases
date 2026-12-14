"""Demo program for the Wave Calculator Database (wave-calculator-signature).
Run: python3 demo-wave-calculator-signature.py
The calculator computes from the numbers given.
"""
# wave-calculator-signature record 1: What A Wave Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
f = 440
lam = 0.78
speed = f * lam
per_minute = f * 60
print(f"Worked example: frequency {f} and wavelength {lam} — wave speed {fmt(speed)} metres per second, waves per minute {fmt(per_minute)} waves per minute.")
print(f"Equation: wave speed = {f} x {lam} = {fmt(speed)}.")
