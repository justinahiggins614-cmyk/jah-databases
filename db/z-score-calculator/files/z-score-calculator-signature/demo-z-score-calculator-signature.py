"""Demo program for the Z-Score Calculator Database (z-score-calculator-signature).
Run: python3 demo-z-score-calculator-signature.py
The calculator computes from the numbers given.
"""
# z-score-calculator-signature record 1: What A Z-Score Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
x = 85
mean = 75
sd = 10
deviation = x - mean
z = deviation / sd
print(f"Worked example: value {x}, mean {mean} and standard deviation {sd} — z-score {fmt(z)}, deviation {fmt(deviation)}.")
print(f"Equation: z-score = ({x} - {mean}) / {sd} = {fmt(z)}.")
