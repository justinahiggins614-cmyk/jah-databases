"""Demo program for the Tip Calculator + Discount Calculator Mix Database (tip-discount-calculator-signature).
Run: python3 demo-tip-discount-calculator-signature.py
The calculator computes from the numbers given.
"""
# tip-discount-calculator-signature record 1: What A Tip Calculator + Discount Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
bill = 100
tip_pct = 15
discount_pct = 10
discount = bill * discount_pct / 100
discounted_price = bill - discount
tip = discounted_price * tip_pct / 100
total = discounted_price + tip
print(f"Worked example: bill {bill} dollars, tip {tip_pct} percent and discount {discount_pct} percent — discount {fmt(discount)}, price after the discount {fmt(discounted_price)}, tip {fmt(tip)}, total {fmt(total)}.")
print(f"Equation: total = ({bill} - {bill} x {discount_pct} / 100) x (1 + {tip_pct} / 100) = {fmt(total)}.")
