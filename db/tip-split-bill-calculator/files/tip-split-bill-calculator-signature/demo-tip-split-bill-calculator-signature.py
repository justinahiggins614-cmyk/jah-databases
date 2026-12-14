"""Demo program for the Tip Calculator + Split Bill Calculator Mix Database (tip-split-bill-calculator-signature).
Run: python3 demo-tip-split-bill-calculator-signature.py
The calculator computes from the numbers given.
"""
# tip-split-bill-calculator-signature record 1: What A Tip Calculator + Split Bill Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
bill = 100
tip_pct = 20
people = 4
tip_amount = bill * tip_pct / 100
total = bill + tip_amount
per_person = total / people
tip_per_person = tip_amount / people
print(f"Worked example: bill {bill}, tip {tip_pct} percent and people {people} — tip {fmt(tip_amount)}, total {fmt(total)}, share per person {fmt(per_person)}, tip per person {fmt(tip_per_person)}.")
print(f"Equation: total = {bill} x (1 + {tip_pct}/100) = {fmt(total)}.")
