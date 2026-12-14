"""Demo program for the Toll Calculator Database (toll-calculator-signature).
Run: python3 demo-toll-calculator-signature.py
The calculator computes from the numbers given.
"""
# toll-calculator-signature record 1: What A Toll Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _tlct(i):
    distance, rate, trips = i["distance"], i["rate"], i["trips"]
    total_miles = distance * trips
    total_toll = total_miles * rate
    return {"total_miles": total_miles, "total_toll": total_toll,
            "toll_per_trip": distance * rate}, None
distance = 50
rate = 0.12
trips = 10
res, err = _tlct({'distance': distance, 'rate': rate, 'trips': trips})
total_miles = res['total_miles']
total_toll = res['total_toll']
toll_per_trip = res['toll_per_trip']
print(f"Worked example: distance {distance} miles at {rate} dollars a mile for {trips} trips — total miles {fmt(total_miles)}, total toll {fmt(total_toll)} dollars, toll per trip {fmt(toll_per_trip)} dollars.")
print(f"Equation: total toll = {distance} miles x {trips} trips x {rate} dollars a mile = {fmt(total_toll)}.")
