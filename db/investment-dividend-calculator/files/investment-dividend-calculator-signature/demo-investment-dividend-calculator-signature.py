"""Demo program for the Investment Calculator + Dividend Calculator Mix Database (investment-dividend-calculator-signature).
Run: python3 demo-investment-dividend-calculator-signature.py
The calculator computes from the numbers given.
"""
# investment-dividend-calculator-signature record 1: What An Investment Calculator + Dividend Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
shares = 100
price_per_share = 50
dividend_yield_pct = 4
years = 10
investment = shares * price_per_share
annual_dividend = investment * dividend_yield_pct / 100
total_dividends = annual_dividend * years
total_value = investment + total_dividends
print(f"Worked example: {shares} shares at {price_per_share} dollars each, dividend yield {dividend_yield_pct} percent and {years} years — investment {fmt(investment)}, annual dividend {fmt(annual_dividend)}, total dividends {fmt(total_dividends)}, total value {fmt(total_value)}.")
print(f"Equation: total value = {shares} x {price_per_share} x (1 + {dividend_yield_pct} / 100 x {years}) = {fmt(total_value)}.")
