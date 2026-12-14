"""Demo program for the Vehicle Depreciation Calculator Database (vehicle-depreciation-calculator-signature).
Run: python3 demo-vehicle-depreciation-calculator-signature.py
The calculator computes from the numbers given.
"""
# vehicle-depreciation-calculator-signature record 25: What A Vehicle Depreciation Calculator Is — Worked
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: annual depreciation = (purchase cost - salvage value) / useful life; current value = purchase cost - annual depreciation x years passed (straight-line model).")
cost = 30000
salvage = 5000
life = 5
t = 2
annual_depreciation = (cost - salvage) / life
current_value = cost - annual_depreciation * t
print(f"Worked example: purchase cost {cost}, salvage value {salvage}, useful life {life} and years passed {t} — annual depreciation {fmt(annual_depreciation)}, current value {fmt(current_value)}.")
print(f"Equation: current value = {cost} - ({cost} - {salvage}) / {life} x {t} = {fmt(current_value)}.")
