"""Demo program for the Pulley Calculator Database (pulley-calculator-signature).
Run: python3 demo-pulley-calculator-signature.py
The calculator computes from the numbers given.
"""
# pulley-calculator-signature record 1: What A Pulley Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: mechanical advantage = number of rope segments; output force = load / number of rope segments.")
segments = 4
load = 400
mechanical_advantage = segments
output_force = load / segments
print(f"Worked example: rope segments {segments} and load {load} — mechanical advantage {fmt(mechanical_advantage)}, output force {fmt(output_force)}.")
print(f"Equation: output force = {load} / {segments} = {fmt(output_force)}.")
