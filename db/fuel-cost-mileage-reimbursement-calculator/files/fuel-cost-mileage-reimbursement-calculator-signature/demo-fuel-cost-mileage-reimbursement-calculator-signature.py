"""Demo program for the Fuel Cost Calculator + Mileage Reimbursement Calculator Mix Database (fuel-cost-mileage-reimbursement-calculator-signature).
Run: python3 demo-fuel-cost-mileage-reimbursement-calculator-signature.py
The calculator computes from the numbers given.
"""
# fuel-cost-mileage-reimbursement-calculator-signature record 1: What A Fuel Cost Calculator + Mileage Reimbursement Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
distance = 300
mpg = 30
price = 3.5
rate = 0.67
gallons = distance / mpg
fuel_cost = gallons * price
reimbursement = distance * rate
print(f"Worked example: distance {distance} miles, miles per gallon {mpg}, fuel price {price} dollars per gallon and reimbursement rate {rate} dollars per mile — gallons {fmt(gallons)}, fuel cost {fmt(fuel_cost)} dollars, reimbursement {fmt(reimbursement)} dollars.")
print(f"Equation: fuel cost = {distance} / {mpg} x {price} = {fmt(fuel_cost)}.")
