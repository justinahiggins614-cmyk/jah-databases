"""Demo program for the T-Test Calculator Database (t-test-calculator-signature).
Run: python3 demo-t-test-calculator-signature.py
The calculator computes from the numbers given.
"""
# t-test-calculator-signature record 1: What A T-Test Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
mean = 105
mu0 = 100
sd = 10
n = 25
se = sd / math.sqrt(n)
t = (mean - mu0) / se
df = n - 1
print(f"Worked example: sample mean {mean}, null mean {mu0}, standard deviation {sd} and sample size {n} — t statistic {fmt(t)}, standard error {fmt(se)}, degrees of freedom {fmt(df)}.")
print(f"Equation: t = ({mean} - {mu0}) / ({sd} / square root of {n}) = {fmt(t)}.")
