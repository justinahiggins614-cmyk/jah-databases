"""Demo program for the Battery Life Calculator Database (battery-life-calculator-signature).
Run: python3 demo-battery-life-calculator-signature.py
The calculator computes from the numbers given.
"""
# battery-life-calculator-signature record 1: What A Battery Life Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
capacity_mah = 2000
load_ma = 100
hours = capacity_mah / load_ma
minutes = hours * 60
days = hours / 24
print(f"Worked example: capacity {capacity_mah} milliamp-hours and load {load_ma} milliamps — hours {fmt(hours)}, minutes {fmt(minutes)}, days {fmt(days)}.")
print(f"Equation: hours = {capacity_mah} / {load_ma} = {fmt(hours)}.")
