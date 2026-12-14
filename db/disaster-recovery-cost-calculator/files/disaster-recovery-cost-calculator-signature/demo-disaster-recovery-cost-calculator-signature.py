"""Demo program for the Disaster Recovery Cost Calculator Database (disaster-recovery-cost-calculator-signature).
Run: python3 demo-disaster-recovery-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# disaster-recovery-cost-calculator-signature record 1: What A Disaster Recovery Cost Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
h = 8
c = 500
f = 2000
downtime_cost = h * c
fixed_cost = f
total = h * c + f
print(f"Worked example: downtime {h} hours, cost {c} dollars per hour and fixed cost {f} dollars — downtime cost {fmt(downtime_cost)} dollars, fixed cost {fmt(fixed_cost)} dollars, total cost {fmt(total)} dollars.")
print(f"Equation: total cost = {h} x {c} + {f} = {fmt(total)}.")
