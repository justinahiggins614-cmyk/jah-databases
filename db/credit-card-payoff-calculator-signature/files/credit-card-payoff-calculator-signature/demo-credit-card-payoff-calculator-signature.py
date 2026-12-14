"""Demo program for the Credit Card Payoff Calculator Database (credit-card-payoff-calculator-signature).
Run: python3 demo-credit-card-payoff-calculator-signature.py
The calculator computes from the numbers given.
"""
# credit-card-payoff-calculator-signature record 1: What A Credit Card Payoff Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def cc_months(balance, apr, payment):
    r = apr / 1200
    if balance <= 0:
        return 0
    if r == 0:
        return math.ceil(balance / payment)
    return math.ceil(-math.log(1 - balance * r / payment) / math.log(1 + r))
balance = 5000
apr = 18
payment = 200
r = apr / 1200
months = cc_months(balance, apr, payment)
total_paid = months * payment
total_interest = total_paid - balance
print(f"Worked example: balance {balance}, yearly rate {apr} percent and monthly payment {payment} — months to payoff {fmt(months)}, total paid {fmt(total_paid)}, total interest {fmt(total_interest)}.")
print(f"Equation: months to payoff = ceil(-log(1 - {balance} x {apr} / 1200 / {payment}) / log(1 + {apr} / 1200)) = {fmt(months)}.")
