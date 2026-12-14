"""Demo program for the Moving Cost Calculator Database (moving-cost-calculator-signature).
Run: python3 demo-moving-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# moving-cost-calculator-signature record 1: What A Moving Cost Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
distance = 500
weight = 4000
rate = 2
transport_cost = distance * rate
weight_cost = weight * 0.5
total_cost = transport_cost + weight_cost
print(f"Worked example: distance {distance}, weight {weight} and rate {rate} — transport cost {fmt(transport_cost)}, weight cost {fmt(weight_cost)}, total cost {fmt(total_cost)}.")
print(f"Equation: total cost = distance x rate + weight x 0.5 = {fmt(total_cost)}.")
