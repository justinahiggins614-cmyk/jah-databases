"""Demo program for the Discount Calculator Database (discount-calculator-signature).
Run: python3 demo-discount-calculator-signature.py
The calculator computes from the numbers given. All figures are demo figures, not a binding quote.
"""
# discount-calculator-signature record 25: A Worked Example, Continued
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
price = 200
percent = 25
saving = price * percent / 100
sale = price - saving
print(f"Worked example: price {price} and discount {percent} percent — saving ${fmt(saving)}, sale price ${fmt(sale)}.")
print(f"Equation: saving = {price} x {percent}% = {fmt(saving)}.")
