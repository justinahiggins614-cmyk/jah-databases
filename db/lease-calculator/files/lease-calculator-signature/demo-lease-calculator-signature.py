"""Demo program for the Lease Calculator Database (lease-calculator-signature).
Run: python3 demo-lease-calculator-signature.py
The calculator computes from the numbers given.
"""
# lease-calculator-signature record 1: What A Lease Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _lsca(i):
    cap, residual, factor, term, down = i["cap"], i["residual"], i["factor"], i["term"], i["down"]
    if term <= 0:
        return None, "Term must be greater than zero."
    if residual > cap:
        return None, "Residual value must not exceed the capitalized cost."
    dep = (cap - residual) / term
    fin = (cap + residual) * factor
    monthly = dep + fin
    return {"monthly_payment": monthly, "total_cost": monthly * term + down, "depreciation_fee": dep, "finance_fee": fin}, None
cap = 30000
residual = 18000
factor = 0.0025
term = 36
down = 2000
res, err = _lsca({'cap': cap, 'residual': residual, 'factor': factor, 'term': term, 'down': down})
monthly_payment = res['monthly_payment']
total_cost = res['total_cost']
depreciation_fee = res['depreciation_fee']
finance_fee = res['finance_fee']
print(f"Worked example: capitalized cost {cap} dollars, residual value {residual} dollars, money factor {factor}, term {term} months, down payment {down} dollars — monthly payment {fmt(monthly_payment)} dollars a month, total cost {fmt(total_cost)} dollars, depreciation fee {fmt(depreciation_fee)} dollars a month, finance fee {fmt(finance_fee)} dollars a month.")
print(f"Equation: monthly payment = depreciation fee plus finance fee = {fmt(monthly_payment)}.")
