"""Demo program for the Debt Snowball Calculator Database (debt-snowball-calculator-signature).
Run: python3 demo-debt-snowball-calculator-signature.py
The calculator computes from the numbers given.
"""
# debt-snowball-calculator-signature record 1: What A Debt Snowball Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _dsdb(i):
    bals = sorted([float(i["b1"]), float(i["b2"]), float(i["b3"])])
    apr, minpay, extra = i["apr"], i["minpay"], i["extra"]
    m = apr / 1200.0
    total = i["b1"] + i["b2"] + i["b3"]
    if total <= 0:
        return None, "At least one balance must be greater than zero."
    if minpay + extra <= total * m:
        return None, "Monthly payment does not cover the monthly interest."
    months = 0
    total_interest = 0.0
    total_paid = 0.0
    while any(b > 0 for b in bals) and months < 600:
        pay_left = minpay + extra
        for j in range(3):
            if bals[j] > 0:
                interest = bals[j] * m
                total_interest += interest
                bals[j] += interest
        for j in range(3):
            if pay_left <= 0:
                break
            if bals[j] > 0:
                pay = pay_left if pay_left < bals[j] else bals[j]
                bals[j] -= pay
                pay_left -= pay
                total_paid += pay
        months += 1
    if any(b > 0 for b in bals):
        return None, "The debts are not paid off within six hundred months."
    return {"months": months, "total_interest": total_interest, "total_paid": total_paid}, None
b1 = 500
b2 = 1500
b3 = 3000
apr = 12
minpay = 100
extra = 50
res, err = _dsdb({'b1': b1, 'b2': b2, 'b3': b3, 'apr': apr, 'minpay': minpay, 'extra': extra})
months = res['months']
total_interest = res['total_interest']
total_paid = res['total_paid']
print(f"Worked example: first balance {b1} dollars, second balance {b2} dollars, third balance {b3} dollars, demo annual rate {apr} percent, monthly minimum payment {minpay} dollars, extra monthly payment {extra} dollars — months to debt-free {fmt(months)} months, total interest {fmt(total_interest)} dollars, total paid {fmt(total_paid)} dollars.")
print(f"Equation: months to debt-free from balances {b1}, {b2} and {b3} = {fmt(months)}.")
