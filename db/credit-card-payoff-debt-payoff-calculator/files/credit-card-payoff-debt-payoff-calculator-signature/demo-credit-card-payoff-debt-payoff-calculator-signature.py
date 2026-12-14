"""Demo program for the Credit Card Payoff Calculator + Debt Payoff Calculator Mix Database (credit-card-payoff-debt-payoff-calculator-signature).
Run: python3 demo-credit-card-payoff-debt-payoff-calculator-signature.py
The calculator computes from the numbers given.
"""
# credit-card-payoff-debt-payoff-calculator-signature record 1: What A Credit Card Payoff Calculator + Debt Payoff Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def payoff_months(balance, apr_pct, monthly_payment):
    r = apr_pct / 100 / 12
    if balance == 0:
        return 0.0
    if monthly_payment <= 0 or monthly_payment <= balance * r:
        return 0.0
    if r == 0:
        return balance / monthly_payment
    return -math.log(1 - r * balance / monthly_payment) / math.log(1 + r)
balance = 5000
apr_pct = 18
monthly_payment = 200
months = payoff_months(balance, apr_pct, monthly_payment)
months_ceil = math.ceil(months)
total_paid = months_ceil * monthly_payment
total_interest = total_paid - balance
print(f"Worked example: balance {balance} dollars, annual rate {apr_pct} percent and monthly payment {monthly_payment} dollars — months to pay off {fmt(months)}, payments to pay off {fmt(months_ceil)}, total paid {fmt(total_paid)}, total interest {fmt(total_interest)}.")
print(f"Equation: months = -ln(1 - ({apr_pct} / 1200) x {balance} / {monthly_payment}) / ln(1 + {apr_pct} / 1200) = {fmt(months)}.")
