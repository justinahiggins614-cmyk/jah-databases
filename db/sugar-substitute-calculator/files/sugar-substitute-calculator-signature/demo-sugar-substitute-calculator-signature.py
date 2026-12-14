"""Demo program for the Sugar Substitute Calculator Database (sugar-substitute-calculator-signature).
Run: python3 demo-sugar-substitute-calculator-signature.py
The calculator computes from the numbers given.
"""
# sugar-substitute-calculator-signature record 1: What A Sugar Substitute Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
sugar = 100
ratio = 0.005
substitute = sugar * ratio
saved = sugar - substitute
tsp = substitute / 4
print(f"Worked example: sugar {sugar} grams and substitute ratio {ratio} — substitute {fmt(substitute)} grams, sugar saved {fmt(saved)} grams, substitute {fmt(tsp)} teaspoons.")
print(f"Equation: substitute = {sugar} x {ratio} = {fmt(substitute)} grams.")
