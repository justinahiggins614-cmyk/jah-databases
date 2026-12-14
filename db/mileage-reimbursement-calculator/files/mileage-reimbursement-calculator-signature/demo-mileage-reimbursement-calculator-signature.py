"""Demo program for the Mileage Reimbursement Calculator Database (mileage-reimbursement-calculator-signature).
Run: python3 demo-mileage-reimbursement-calculator-signature.py
The calculator computes from the numbers given.
"""
# mileage-reimbursement-calculator-signature record 1: What A Mileage Reimbursement Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _mrml(i):
    miles, rate, trips = i["miles"], i["rate"], i["trips"]
    total_miles = miles * trips
    amount = total_miles * rate
    per_trip = miles * rate
    return {"total_miles": total_miles, "amount": amount,
            "amount_per_trip": per_trip}, None
miles = 120
rate = 0.7
trips = 5
res, err = _mrml({'miles': miles, 'rate': rate, 'trips': trips})
total_miles = res['total_miles']
amount = res['amount']
amount_per_trip = res['amount_per_trip']
print(f"Worked example: miles a trip {miles} at {rate} dollars a mile for {trips} trips — total miles {fmt(total_miles)}, amount {fmt(amount)} dollars, amount per trip {fmt(amount_per_trip)} dollars.")
print(f"Equation: amount = {miles} miles a trip x {trips} trips x {rate} dollars a mile = {fmt(amount)}.")
