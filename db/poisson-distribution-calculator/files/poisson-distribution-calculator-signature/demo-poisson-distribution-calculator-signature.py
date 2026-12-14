"""Demo program for the Poisson Distribution Calculator Database (poisson-distribution-calculator-signature).
Run: python3 demo-poisson-distribution-calculator-signature.py
The calculator computes from the numbers given.
"""
# poisson-distribution-calculator-signature record 1: What A Poisson Distribution Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
lam = 3
k = 2
probability = math.exp(-lam) * lam**k / math.factorial(k)
cumulative = sum(math.exp(-lam) * lam**i / math.factorial(i) for i in range(k + 1))
mean = lam
print(f"Worked example: expected count {lam} and observed count {k} — probability {fmt(probability)}, cumulative probability {fmt(cumulative)}, mean {fmt(mean)}.")
print(f"Equation: probability = e to the power minus {lam} x {lam} to the power {k} over {k} factorial = {fmt(probability)}.")
