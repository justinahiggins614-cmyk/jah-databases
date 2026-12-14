"""Demo program for the Debt Payoff Calculator Database (debt-payoff-calculator-signature).
Run: python3 demo-debt-payoff-calculator-signature.py
The calculator computes from the numbers given.
"""
# debt-payoff-calculator-signature record 1: What A Debt Payoff Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _dpdb(i):
    balance, apr, payment = i["balance"], i["apr"], i["payment"]
    if balance <= 0:
        return None, "Balance must be greater than zero."
    m = apr / 1200.0
    if payment <= balance * m:
        return None, "Monthly payment does not cover the monthly interest."
    bal = balance
    months = 0
    total_paid = 0.0
    while bal > 0 and months < 600:
        interest = bal * m
        pay = payment if payment < bal + interest else bal + interest
        bal = bal + interest - pay
        total_paid += pay
        months += 1
    if bal > 0:
        return None, "The debt is not paid off within six hundred months."
    return {"months": months, "total_interest": total_paid - balance, "total_paid": total_paid}, None
balance = 5000
apr = 18
payment = 200
res, err = _dpdb({'balance': balance, 'apr': apr, 'payment': payment})
months = res['months']
total_interest = res['total_interest']
total_paid = res['total_paid']
print(f"Worked example: balance {balance} dollars, demo annual rate {apr} percent, monthly payment {payment} dollars — months to pay off {fmt(months)} months, total interest {fmt(total_interest)} dollars, total paid {fmt(total_paid)} dollars.")
print(f"Equation: months to pay off balance {balance} = {fmt(months)}.")
