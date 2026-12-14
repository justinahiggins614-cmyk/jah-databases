"""Demo program for the Down Payment Calculator Database (down-payment-calculator-signature).
Run: python3 demo-down-payment-calculator-signature.py
The calculator computes from the numbers given.
"""
# down-payment-calculator-signature record 1: What A Down Payment Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _dpdw(i):
    price, percent, rate, term = i["price"], i["percent"], i["rate"], i["term"]
    if term <= 0:
        return None, "Term must be greater than zero."
    down = price * percent / 100.0
    loan = price - down
    r = rate / 1200.0
    n = int(round(term * 12))
    if r == 0:
        monthly = loan / n
    else:
        monthly = loan * r / (1.0 - (1.0 + r) ** (-n))
    return {"down_payment": down, "loan_amount": loan, "monthly_payment": monthly}, None
price = 300000
percent = 20
rate = 6
term = 30
res, err = _dpdw({'price': price, 'percent': percent, 'rate': rate, 'term': term})
down_payment = res['down_payment']
loan_amount = res['loan_amount']
monthly_payment = res['monthly_payment']
print(f"Worked example: price {price} dollars, down payment percent {percent} percent, demo rate {rate} percent, term {term} years — down payment {fmt(down_payment)} dollars, loan amount {fmt(loan_amount)} dollars, monthly payment {fmt(monthly_payment)} dollars a month.")
print(f"Equation: down payment = {price} x {percent} over one hundred = {fmt(down_payment)}.")
