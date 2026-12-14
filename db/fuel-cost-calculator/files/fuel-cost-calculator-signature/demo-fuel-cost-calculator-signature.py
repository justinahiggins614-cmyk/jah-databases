"""Demo program for the Fuel Cost Calculator Database (fuel-cost-calculator-signature).
Run: python3 demo-fuel-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# fuel-cost-calculator-signature record 1: What A Fuel Cost Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _fcff(i):
    distance, mpg, price = i["distance"], i["mpg"], i["price"]
    if mpg == 0:
        return None, "Miles per gallon must be greater than zero."
    gallons = distance / mpg
    cost = gallons * price
    cpm = cost / distance if distance > 0 else 0.0
    return {"gallons": gallons, "cost": cost, "cost_per_mile": cpm}, None
distance = 300
mpg = 30
price = 3.5
res, err = _fcff({'distance': distance, 'mpg': mpg, 'price': price})
gallons = res['gallons']
cost = res['cost']
cost_per_mile = res['cost_per_mile']
print(f"Worked example: distance {distance} miles, {mpg} miles a gallon, price {price} dollars a gallon — gallons {fmt(gallons)}, cost {fmt(cost)} dollars, cost per mile {fmt(cost_per_mile)} dollars.")
print(f"Equation: cost = {distance} miles over {mpg} miles a gallon times {price} dollars a gallon = {fmt(cost)}.")
