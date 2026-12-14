"""Demo program for the Discount Calculator + Sales Tax Calculator Mix Database (discount-sales-tax-calculator-signature).
Run: python3 demo-discount-sales-tax-calculator-signature.py
The calculator computes from the numbers given.
"""
# discount-sales-tax-calculator-signature record 1: What A Discount Calculator + Sales Tax Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
price = 100
discount_pct = 20
tax_pct = 8
discount_amount = price * discount_pct / 100
discounted_price = price - discount_amount
tax_amount = discounted_price * tax_pct / 100
final_price = discounted_price + tax_amount
print(f"Worked example: price {price}, discount {discount_pct} percent and sales tax {tax_pct} percent — discount {fmt(discount_amount)}, price after discount {fmt(discounted_price)}, sales tax {fmt(tax_amount)}, final price {fmt(final_price)}.")
print(f"Equation: final price = {price} x (1 - {discount_pct}/100) x (1 + {tax_pct}/100) = {fmt(final_price)}.")
