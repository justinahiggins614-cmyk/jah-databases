"""Demo program for the APR Calculator Database (apr-calculator-signature).
Run: python3 demo-apr-calculator-signature.py
The calculator computes from the numbers given.
"""
# apr-calculator-signature record 1: What An APR Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _aprc(i):
    amount, fees, rate, term = i["amount"], i["fees"], i["rate"], i["term"]
    if amount <= 0:
        return None, "Loan amount must be greater than zero."
    if term <= 0:
        return None, "Term must be greater than zero."
    if fees >= amount:
        return None, "Fees must be less than the loan amount."
    r = rate / 1200.0
    n = int(round(term * 12))
    if r == 0:
        payment = amount / n
    else:
        payment = amount * r / (1.0 - (1.0 + r) ** (-n))
    net = amount - fees
    if fees == 0:
        apr = rate
    else:
        lo, hi = 0.0, 1.0
        for _ in range(200):
            mid = (lo + hi) / 2.0
            pv = payment * (1.0 - (1.0 + mid) ** (-n)) / mid
            if pv - net > 0:
                lo = mid
            else:
                hi = mid
        apr = 12.0 * (lo + hi) / 2.0 * 100.0
    return {"apr": apr, "monthly_payment": payment, "total_cost": payment * n}, None
amount = 20000
fees = 500
rate = 6
term = 5
res, err = _aprc({'amount': amount, 'fees': fees, 'rate': rate, 'term': term})
apr = res['apr']
monthly_payment = res['monthly_payment']
total_cost = res['total_cost']
print(f"Worked example: loan amount {amount} dollars, fees {fees} dollars, nominal demo rate {rate} percent, term {term} years — annual percentage rate {fmt(apr)} percent, monthly payment {fmt(monthly_payment)} dollars a month, total cost {fmt(total_cost)} dollars.")
print(f"Equation: annual percentage rate from amount {amount} and fees {fees} = {fmt(apr)}.")
