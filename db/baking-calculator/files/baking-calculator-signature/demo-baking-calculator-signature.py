"""Demo program for the Baking Calculator Database (baking-calculator-signature).
Run: python3 demo-baking-calculator-signature.py
The calculator computes from the numbers given.
"""
# baking-calculator-signature record 1: What A Baking Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
flour = 500
water = 325
salt = 10
yeast = 5
hydration = water / flour * 100 if flour > 0 else 0
total = flour + water + salt + yeast
salt_pct = salt / flour * 100 if flour > 0 else 0
yeast_pct = yeast / flour * 100 if flour > 0 else 0
print(f"Worked example: flour {flour} grams, water {water} grams, salt {salt} grams and yeast {yeast} grams — hydration {fmt(hydration)} percent, total dough weight {fmt(total)} grams, salt {fmt(salt_pct)} percent, yeast {fmt(yeast_pct)} percent.")
print(f"Equation: hydration percent = {water} / {flour} x 100 = {fmt(hydration)}.")
