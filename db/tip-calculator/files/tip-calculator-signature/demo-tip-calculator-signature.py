"""Demo program for the Tip Calculator Database (tip-calculator-signature).
Run: python3 demo-tip-calculator-signature.py
The calculator computes from the numbers given. All figures are demo figures, not a binding quote.
"""
# tip-calculator-signature record 1: What A Tip Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
bill = 80
percent = 20
people = 4
tip = bill * percent / 100
total = bill + tip
per_person = total / people
print(f"Worked example: bill {bill}, tip {percent} percent and {people} people — tip ${fmt(tip)}, total ${fmt(total)}, per person ${fmt(per_person)}.")
print(f"Equation: tip = {bill} x {percent}% = {fmt(tip)}.")
