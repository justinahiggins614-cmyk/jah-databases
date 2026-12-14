"""Demo program for the Dividend Calculator Database (dividend-calculator-signature).
Run: python3 demo-dividend-calculator-signature.py
The calculator computes from the numbers given.
"""
# dividend-calculator-signature record 1: What A Dividend Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
shares = 100
dividend_per_share = 2
price = 50
annual_income = shares * dividend_per_share
div_yield = dividend_per_share / price * 100
monthly_income = annual_income / 12
print(f"Worked example: shares {shares}, dividend per share {dividend_per_share} and price {price} — annual income {fmt(annual_income)}, dividend yield {fmt(div_yield)} percent, monthly income {fmt(monthly_income)}.")
print(f"Equation: annual income = {shares} x {dividend_per_share} = {fmt(annual_income)}.")
