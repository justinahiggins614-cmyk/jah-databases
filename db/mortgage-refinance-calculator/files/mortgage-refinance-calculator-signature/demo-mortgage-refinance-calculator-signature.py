"""Demo program for the Mortgage Calculator + Refinance Calculator Mix Database (mortgage-refinance-calculator-signature).
Run: python3 demo-mortgage-refinance-calculator-signature.py
The calculator computes from the numbers given.
"""
# mortgage-refinance-calculator-signature record 1: What A Mortgage Calculator + Refinance Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def monthly_payment(principal, rate_pct, years):
    n = years * 12
    r = rate_pct / 100 / 12
    if r == 0:
        return principal / n
    return principal * r / (1 - (1 + r) ** (-n))
principal = 300000
rate_pct = 6
years = 30
new_rate_pct = 4.5
payments = years * 12
old_monthly = monthly_payment(principal, rate_pct, years)
new_monthly = monthly_payment(principal, new_rate_pct, years)
monthly_saving = old_monthly - new_monthly
total_saving = monthly_saving * payments
print(f"Worked example: principal {principal} dollars, annual rate {rate_pct} percent, term {years} years and new annual rate {new_rate_pct} percent — number of payments {fmt(payments)}, old monthly payment {fmt(old_monthly)}, new monthly payment {fmt(new_monthly)}, monthly saving {fmt(monthly_saving)}, total saving {fmt(total_saving)}.")
print(f"Equation: old monthly payment from principal {principal}, rate {rate_pct} percent and {years} years = {fmt(old_monthly)}.")
