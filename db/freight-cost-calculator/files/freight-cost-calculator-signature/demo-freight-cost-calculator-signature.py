"""Demo program for the Freight Cost Calculator Database (freight-cost-calculator-signature).
Run: python3 demo-freight-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# freight-cost-calculator-signature record 25: What A Freight Cost Calculator Is — Worked
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: total cost = weight x rate per kilogram + distance x rate per kilometre; cost per kilometre = total cost / distance.")
weight = 1000
distance = 500
rate_kg = 0.5
rate_km = 1.2
total_cost = weight * rate_kg + distance * rate_km
cost_per_km = total_cost / distance
print(f"Worked example: weight {weight}, distance {distance}, rate per kilogram {rate_kg} and rate per kilometre {rate_km} — total cost {fmt(total_cost)}, cost per kilometre {fmt(cost_per_km)}.")
print(f"Equation: total cost = {weight} x {rate_kg} + {distance} x {rate_km} = {fmt(total_cost)}.")
