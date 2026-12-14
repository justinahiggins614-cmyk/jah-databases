"""Demo program for the Combinations Calculator Database (combinations-calculator-signature).
Run: python3 demo-combinations-calculator-signature.py
The calculator computes from the numbers given.
"""
# combinations-calculator-signature record 1: What A Combinations Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
n = 5
r = 2
combinations = math.comb(n, r)
left_out = n - r
print(f"Worked example: choose {r} from {n} items — combinations {fmt(combinations)}, left out {fmt(left_out)}.")
print(f"Equation: combinations = {n}! / ({r}! x ({n} - {r})!) = {fmt(combinations)}.")
