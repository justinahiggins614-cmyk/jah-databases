"""Demo program for the Normal Distribution Calculator Database (normal-distribution-calculator-signature).
Run: python3 demo-normal-distribution-calculator-signature.py
The calculator computes from the numbers given.
"""
# normal-distribution-calculator-signature record 1: What A Normal Distribution Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
x = 85
mean = 75
sd = 10
z = (x - mean) / sd
pdf = math.exp(-0.5 * z * z) / (sd * math.sqrt(2 * math.pi))
cdf = 0.5 * (1 + math.erf(z / math.sqrt(2)))
print(f"Worked example: value {x}, mean {mean} and standard deviation {sd} — z-score {fmt(z)}, density {fmt(pdf)}, cumulative probability {fmt(cdf)}.")
print(f"Equation: z-score = ({x} - {mean}) / {sd} = {fmt(z)}; cumulative probability = {fmt(cdf)}.")
