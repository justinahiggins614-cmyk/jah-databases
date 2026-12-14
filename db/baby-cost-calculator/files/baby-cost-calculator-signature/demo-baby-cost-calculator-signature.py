"""Demo program for the Baby Cost Calculator Database (baby-cost-calculator-signature).
Run: python3 demo-baby-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# baby-cost-calculator-signature record 1: What A Baby Cost Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
diapers = 240
diaper_price = 0.25
other_monthly = 300
diaper_cost = diapers * diaper_price
monthly_total = diaper_cost + other_monthly
annual_total = monthly_total * 12.0
print(f"Worked example: diapers per month {diapers}, diaper price {diaper_price} and other monthly costs {other_monthly} — diaper cost {fmt(diaper_cost)}, monthly total {fmt(monthly_total)}, annual total {fmt(annual_total)}.")
print(f"Equation: monthly total = diapers x diaper price + other monthly = {fmt(monthly_total)}.")
