"""Demo program for the Commission Calculator Database (commission-calculator-signature).
Run: python3 demo-commission-calculator-signature.py
The calculator computes from the numbers given.
"""
# commission-calculator-signature record 1: What A Commission Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _cmsm(i):
    sales, rate = i["sales"], i["rate"]
    commission = sales * rate / 100.0
    return {"commission": commission, "total": sales + commission}, None
sales = 5000
rate = 10
res, err = _cmsm({'sales': sales, 'rate': rate})
commission = res['commission']
total = res['total']
print(f"Worked example: sales {sales} dollars at a commission rate of {rate} percent — commission {fmt(commission)} dollars, total with commission {fmt(total)} dollars.")
print(f"Equation: commission = {sales} x {rate} over one hundred = {fmt(commission)}.")
