"""Demo program for the Fuel Cost Calculator + Trip Cost Calculator Mix Database (fuel-cost-trip-cost-calculator-signature).
Run: python3 demo-fuel-cost-trip-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# fuel-cost-trip-cost-calculator-signature record 1: What A Fuel Cost Calculator + Trip Cost Calculator Mix Is
import math
import datetime
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
distance_miles = 300
mpg = 30
price_per_gallon = 3.5
tolls = 10
gallons = distance_miles / mpg
fuel_cost = gallons * price_per_gallon
total_cost = fuel_cost + tolls
cost_per_mile = 0.0 if distance_miles == 0 else total_cost / distance_miles
print(f"Worked example: distance {distance_miles} miles, {mpg} miles per gallon, price {price_per_gallon} per gallon and tolls {tolls} — gallons {fmt(gallons)}, fuel cost {fmt(fuel_cost)}, total cost {fmt(total_cost)}, cost per mile {fmt(cost_per_mile)}.")
print(f"Equation: total cost = {distance_miles} / {mpg} x {price_per_gallon} + {tolls} = {fmt(total_cost)}.")
