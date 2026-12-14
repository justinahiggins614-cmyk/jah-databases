"""Demo program for the Bond Yield Calculator Database (bond-yield-calculator-signature).
Run: python3 demo-bond-yield-calculator-signature.py
The calculator computes from the numbers given.
"""
# bond-yield-calculator-signature record 1: What A Bond Yield Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
face = 1000
coupon_rate = 5
price = 950
years = 10
coupon = face * coupon_rate / 100
current_yield = coupon / price * 100
ytm = (coupon + (face - price) / years) / ((face + price) / 2) * 100
print(f"Worked example: face value {face}, coupon rate {coupon_rate}, price {price} and years {years} — annual coupon {fmt(coupon)}, current yield {fmt(current_yield)} percent, yield to maturity {fmt(ytm)} percent.")
print(f"Equation: yield to maturity = (coupon + (face - price) / years) / ((face + price) / 2) x 100 = {fmt(ytm)}.")
