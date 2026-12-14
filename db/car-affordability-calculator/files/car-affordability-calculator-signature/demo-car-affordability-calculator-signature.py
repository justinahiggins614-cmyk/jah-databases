"""Demo program for the Car Affordability Calculator Database (car-affordability-calculator-signature).
Run: python3 demo-car-affordability-calculator-signature.py
The calculator computes from the numbers given.
"""
# car-affordability-calculator-signature record 1: What A Car Affordability Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _cacd(i):
    income, debts, down, rate, term = i["income"], i["debts"], i["down"], i["rate"], i["term"]
    if term <= 0:
        return None, "Term must be greater than zero."
    monthly = 0.2 * (income / 12.0) - debts
    if monthly <= 0:
        return None, "Monthly debts take the whole affordable share: the affordable monthly payment is not above zero."
    r = rate / 1200.0
    n = int(round(term * 12))
    if r == 0:
        factor = float(n)
    else:
        factor = (1.0 - (1.0 + r) ** (-n)) / r
    max_loan = monthly * factor
    return {"monthly_payment": monthly, "max_loan": max_loan, "max_price": max_loan + down}, None
income = 60000
debts = 200
down = 5000
rate = 6
term = 5
res, err = _cacd({'income': income, 'debts': debts, 'down': down, 'rate': rate, 'term': term})
monthly_payment = res['monthly_payment']
max_loan = res['max_loan']
max_price = res['max_price']
print(f"Worked example: yearly income {income} dollars, monthly debts {debts} dollars, down payment {down} dollars, demo rate {rate} percent, term {term} years — affordable monthly payment {fmt(monthly_payment)} dollars a month, largest loan {fmt(max_loan)} dollars, largest car price {fmt(max_price)} dollars.")
print(f"Equation: monthly payment = one fifth of {income} over twelve minus {debts} = {fmt(monthly_payment)}.")
