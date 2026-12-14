"""Demo program for the Dice Probability Calculator Database (dice-probability-calculator-signature).
Run: python3 demo-dice-probability-calculator-signature.py
The calculator computes from the numbers given.
"""
# dice-probability-calculator-signature record 1: What A Dice Probability Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def dice_ways(d, s, t):
    d = int(d); s = int(s); t = int(t)
    dp = {0: 1}
    for _ in range(d):
        nd = {}
        for sm, c in dp.items():
            for f in range(1, s + 1):
                nd[sm + f] = nd.get(sm + f, 0) + c
        dp = nd
    return dp.get(t, 0)
d = 2
s = 6
t = 7
ways = dice_ways(d, s, t)
total_outcomes = s ** d
probability = ways / total_outcomes
probability_percent = probability * 100
print(f"Worked example: {d} dice with {s} sides and target sum {t} — ways {fmt(ways)}, total outcomes {fmt(total_outcomes)}, probability {fmt(probability)}, probability {fmt(probability_percent)} percent.")
print(f"Equation: ways to roll {t} with {d} dice of {s} sides = {fmt(ways)}.")
