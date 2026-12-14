"""Demo program for the Wedding Budget Calculator Database (wedding-budget-calculator-signature).
Run: python3 demo-wedding-budget-calculator-signature.py
The calculator computes from the numbers given.
"""
# wedding-budget-calculator-signature record 1: What A Wedding Budget Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
guests = 100
cost_per_guest = 75
fixed_costs = 5000
guest_cost = guests * cost_per_guest
total_cost = guest_cost + fixed_costs
per_guest_cost = total_cost / guests
print(f"Worked example: guests {guests}, cost per guest {cost_per_guest} and fixed costs {fixed_costs} — guest cost {fmt(guest_cost)}, total cost {fmt(total_cost)}, cost per guest all in {fmt(per_guest_cost)}.")
print(f"Equation: total cost = guests x cost per guest + fixed costs = {fmt(total_cost)}.")
