"""Demo program for the Raw Material Calculator Database (raw-material-calculator-signature).
Run: python3 demo-raw-material-calculator-signature.py
The calculator computes from the numbers given.
"""
# raw-material-calculator-signature record 1: What A Raw Material Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: net material = units x material per unit; gross material = net material x (1 + waste percent / 100).")
units = 500
per_unit = 2.5
waste_pct = 10
net_material = units * per_unit
gross_material = net_material * (1 + waste_pct / 100)
print(f"Worked example: units to make {units}, material per unit {per_unit} and waste percent {waste_pct} — net material {fmt(net_material)}, gross material {fmt(gross_material)}.")
print(f"Equation: gross material = {fmt(net_material)} x (1 + {waste_pct} / 100) = {fmt(gross_material)}.")
