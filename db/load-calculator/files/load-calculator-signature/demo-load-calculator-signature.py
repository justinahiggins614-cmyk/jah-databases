"""Demo program for the Load Calculator Database (load-calculator-signature).
Run: python3 demo-load-calculator-signature.py
The calculator computes from the numbers given.
"""
# load-calculator-signature record 1: What A Load Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: uniform load = dead load + live load; total load = uniform load x area.")
dead_load = 2
live_load = 3
area = 50
uniform_load = dead_load + live_load
total_load = uniform_load * area
print(f"Worked example: dead load {dead_load}, live load {live_load} and area {area} — uniform load {fmt(uniform_load)}, total load {fmt(total_load)}.")
print(f"Equation: total load = ({dead_load} + {live_load}) x {area} = {fmt(total_load)}.")
