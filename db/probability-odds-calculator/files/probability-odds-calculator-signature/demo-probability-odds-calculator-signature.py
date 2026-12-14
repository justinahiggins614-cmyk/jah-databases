"""Demo program for the Probability Odds Calculator Database (probability-odds-calculator-signature).
Run: python3 demo-probability-odds-calculator-signature.py
The calculator computes from the numbers given.
"""
# probability-odds-calculator-signature record 1: What A Probability Odds Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
p = 0.25
odds_for = p / (1 - p)
complement = 1 - p
percent = p * 100
print(f"Worked example: probability {p} — odds in favour {fmt(odds_for)}, complement {fmt(complement)}, percent {fmt(percent)}.")
print(f"Equation: odds in favour = {p} / (1 - {p}) = {fmt(odds_for)}.")
