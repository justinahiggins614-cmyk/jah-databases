"""Demo program for the Statistical Significance Calculator Database (statistical-significance-calculator-signature).
Run: python3 demo-statistical-significance-calculator-signature.py
The calculator computes from the numbers given.
"""
# statistical-significance-calculator-signature record 1: What A Statistical Significance Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
mean = 102
pop = 100
sd = 10
n = 25
se = sd / math.sqrt(n)
z = (mean - pop) / se
p_value = 2 * (1 - (0.5 * (1 + math.erf(abs(z) / math.sqrt(2)))))
print(f"Worked example: sample mean {mean}, population mean {pop}, standard deviation {sd} and sample size {n} — standard error {fmt(se)}, z score {fmt(z)}, p value {fmt(p_value)}.")
print(f"Equation: z score = ({mean} - {pop}) / se = {fmt(z)}.")
