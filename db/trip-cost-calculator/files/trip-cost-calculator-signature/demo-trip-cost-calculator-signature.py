"""Demo program for the Trip Cost Calculator Database (trip-cost-calculator-signature).
Run: python3 demo-trip-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# trip-cost-calculator-signature record 1: What A Trip Cost Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _tctt(i):
    distance, mpg, price, nights, nightly = i["distance"], i["mpg"], i["price"], i["nights"], i["nightly_rate"]
    if mpg == 0:
        return None, "Miles per gallon must be greater than zero."
    gallons = distance / mpg
    fuel_cost = gallons * price
    lodging_cost = nights * nightly
    total = fuel_cost + lodging_cost
    return {"fuel_gallons": gallons, "fuel_cost": fuel_cost,
            "lodging_cost": lodging_cost, "total_cost": total}, None
distance = 600
mpg = 30
price = 3.5
nights = 3
nightly_rate = 120
res, err = _tctt({'distance': distance, 'mpg': mpg, 'price': price, 'nights': nights, 'nightly_rate': nightly_rate})
fuel_gallons = res['fuel_gallons']
fuel_cost = res['fuel_cost']
lodging_cost = res['lodging_cost']
total_cost = res['total_cost']
print(f"Worked example: distance {distance} miles, {mpg} miles a gallon, price {price} dollars a gallon, nights {nights} at {nightly_rate} dollars a night — fuel gallons {fmt(fuel_gallons)}, fuel cost {fmt(fuel_cost)} dollars, lodging cost {fmt(lodging_cost)} dollars, total cost {fmt(total_cost)} dollars.")
print(f"Equation: total cost = {distance} miles over {mpg} miles a gallon times {price} dollars a gallon plus {nights} nights x {nightly_rate} dollars a night = {fmt(total_cost)}.")
