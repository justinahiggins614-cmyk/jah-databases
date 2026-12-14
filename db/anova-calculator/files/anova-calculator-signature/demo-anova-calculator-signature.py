"""Demo program for the ANOVA Calculator Database (anova-calculator-signature).
Run: python3 demo-anova-calculator-signature.py
The calculator computes from the numbers given.
"""
# anova-calculator-signature record 1: What An ANOVA Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
m1 = 10
m2 = 12
m3 = 14
n1 = 5
n2 = 5
n3 = 5
s2 = 4
grand = (n1 * m1 + n2 * m2 + n3 * m3) / (n1 + n2 + n3)
msb = (n1 * (m1 - grand) ** 2 + n2 * (m2 - grand) ** 2 + n3 * (m3 - grand) ** 2) / 2
f = msb / s2
print(f"Worked example: group means {m1}, {m2}, {m3}, group sizes {n1}, {n2}, {n3} and within-group variance {s2} — F ratio {fmt(f)}, between-group mean square {fmt(msb)}, grand mean {fmt(grand)}.")
print(f"Equation: F = between-group mean square / within-group variance = {fmt(f)}.")
