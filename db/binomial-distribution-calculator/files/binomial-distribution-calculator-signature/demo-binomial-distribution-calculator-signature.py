"""Demo program for the Binomial Distribution Calculator Database (binomial-distribution-calculator-signature).
Run: python3 demo-binomial-distribution-calculator-signature.py
The calculator computes from the numbers given.
"""
# binomial-distribution-calculator-signature record 1: What A Binomial Distribution Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
n = 10
k = 3
p = 0.5
probability = math.comb(n, k) * p**k * (1 - p)**(n - k)
cumulative = sum(math.comb(n, i) * p**i * (1 - p)**(n - i) for i in range(k + 1))
mean = n * p
print(f"Worked example: {n} trials, {k} successes, chance of success {p} — probability {fmt(probability)}, cumulative probability {fmt(cumulative)}, mean {fmt(mean)}.")
print(f"Equation: probability = C({n}, {k}) x {p} to the power {k} x (1 - {p}) to the power {n} minus {k} = {fmt(probability)}.")
