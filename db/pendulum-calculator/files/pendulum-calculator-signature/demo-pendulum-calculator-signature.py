"""Demo program for the Pendulum Calculator Database (pendulum-calculator-signature).
Run: python3 demo-pendulum-calculator-signature.py
The calculator computes from the numbers given.
"""
# pendulum-calculator-signature record 1: What A Pendulum Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
L = 1
period = 2 * math.pi * math.sqrt(L / 9.80665)
ten_swings = 10 * 2 * math.pi * math.sqrt(L / 9.80665)
print(f"Worked example: length {L} — period {fmt(period)} seconds, time for ten swings {fmt(ten_swings)} seconds.")
print(f"Equation: period = 2 x pi x sqrt({L} / 9.80665) = {fmt(period)}.")
