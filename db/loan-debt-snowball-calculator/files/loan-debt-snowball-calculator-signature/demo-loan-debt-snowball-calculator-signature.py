"""Demo program for the Loan Calculator + Debt Snowball Calculator Mix Database (loan-debt-snowball-calculator-signature).
Run: python3 demo-loan-debt-snowball-calculator-signature.py
The calculator computes from the numbers given.
"""
# loan-debt-snowball-calculator-signature record 1: What A Loan Calculator + Debt Snowball Calculator Mix Is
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
balance1 = 1000
balance2 = 4000
apr_pct = 18
monthly_payment = 200
total_balance = balance1 + balance2
smallest_balance = min(balance1, balance2)
months = payoff_months(total_balance, apr_pct, monthly_payment)
months_first = payoff_months(smallest_balance, apr_pct, monthly_payment)
months_ceil = math.ceil(months)
total_paid = months_ceil * monthly_payment
total_interest = total_paid - total_balance
print(f"Worked example: first balance {balance1} dollars, second balance {balance2} dollars, annual rate {apr_pct} percent and monthly payment {monthly_payment} dollars — total balance {fmt(total_balance)}, smallest balance {fmt(smallest_balance)}, months to clear the smallest balance {fmt(months_first)}, months to pay off {fmt(months)}, payments to pay off {fmt(months_ceil)}, total paid {fmt(total_paid)}, total interest {fmt(total_interest)}.")
print(f"Equation: months = -ln(1 - ({apr_pct} / 1200) x {fmt(total_balance)} / {monthly_payment}) / ln(1 + {apr_pct} / 1200) = {fmt(months)}.")
