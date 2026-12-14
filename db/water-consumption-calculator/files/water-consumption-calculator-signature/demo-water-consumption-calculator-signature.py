"""Demo program for the Water Consumption Calculator Database (water-consumption-calculator-signature).
Run: python3 demo-water-consumption-calculator-signature.py
The calculator computes from the numbers given.
"""
# water-consumption-calculator-signature record 25: What A Water Consumption Calculator Is — Second Set
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
p = 6
l = 225
d = 45
daily_litres = p * l
total_litres = p * l * d
print(f"Worked example: people {p}, litres {l} per person per day and days {d} — daily use {fmt(daily_litres)} litres, total use {fmt(total_litres)} litres.")
print(f"Equation: total use = {p} x {l} x {d} = {fmt(total_litres)}.")
