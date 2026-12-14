"""Demo program for the Promotional Pricing Calculator Database (promotional-pricing-calculator-signature).
Run: python3 demo-promotional-pricing-calculator-signature.py
The calculator computes from the numbers given.
"""
# promotional-pricing-calculator-signature record 25: What A Promotional Pricing Calculator Is — Worked
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: sale price = price x (1 - discount percent / 100); savings = price - sale price.")
price = 100
discount_pct = 20
sale_price = price * (1 - discount_pct / 100)
savings = price - sale_price
print(f"Worked example: price {price} and discount percent {discount_pct} — sale price {fmt(sale_price)}, savings {fmt(savings)}.")
print(f"Equation: sale price = {price} x (1 - {discount_pct} / 100) = {fmt(sale_price)}.")
