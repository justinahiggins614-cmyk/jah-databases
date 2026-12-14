"""Demo program for the Probability Calculator Database (probability-calculator-signature).
Run: python3 demo-probability-calculator-signature.py
The calculator computes from the numbers given.
"""
# probability-calculator-signature record 25: What A Probability Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
favorable = 1
total = 2
p = favorable / total
complement = 1 - p
percent = p * 100
print(f"Worked example: favorable outcomes {favorable} out of {total} total outcomes — probability {fmt(p)}, complement {fmt(complement)}, percent {fmt(percent)}.")
print(f"Equation: probability = {favorable} / {total} = {fmt(p)}.")
