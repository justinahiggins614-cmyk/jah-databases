"""Demo program for the Coin Flip Probability Calculator Database (coin-flip-probability-calculator-signature).
Run: python3 demo-coin-flip-probability-calculator-signature.py
The calculator computes from the numbers given.
"""
# coin-flip-probability-calculator-signature record 1: What A Coin Flip Probability Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
n = 10
k = 5
combinations = math.comb(n, k)
total_outcomes = 2 ** n
probability = combinations / total_outcomes
probability_percent = probability * 100
print(f"Worked example: {n} flips with {k} heads — combinations {fmt(combinations)}, total outcomes {fmt(total_outcomes)}, probability {fmt(probability)}, probability {fmt(probability_percent)} percent.")
print(f"Equation: ways to flip {k} heads in {n} flips = {fmt(combinations)}.")
