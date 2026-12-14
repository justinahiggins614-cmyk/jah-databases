"""Demo program for the Rental Yield Calculator Database (rental-yield-calculator-signature).
Run: python3 demo-rental-yield-calculator-signature.py
The calculator computes from the numbers given.
"""
# rental-yield-calculator-signature record 25: What A Rental Yield Calculator Is — Worked
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: gross yield = annual rent / property value x 100 (percent); net yield = (annual rent - annual costs) / property value x 100 (percent).")
annual_rent = 12000
property_value = 300000
annual_costs = 2000
gross_yield_pct = annual_rent / property_value * 100
net_yield_pct = (annual_rent - annual_costs) / property_value * 100
print(f"Worked example: annual rent {annual_rent}, property value {property_value} and annual costs {annual_costs} — gross yield {fmt(gross_yield_pct)}, net yield {fmt(net_yield_pct)}.")
print(f"Equation: gross yield = {annual_rent} / {property_value} x 100 = {fmt(gross_yield_pct)}.")
