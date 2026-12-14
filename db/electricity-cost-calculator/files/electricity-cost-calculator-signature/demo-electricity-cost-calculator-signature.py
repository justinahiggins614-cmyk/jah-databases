"""Demo program for the Electricity Cost Calculator Database (electricity-cost-calculator-signature).
Run: python3 demo-electricity-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# electricity-cost-calculator-signature record 1: What An Electricity Cost Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
watts = 100
hours = 5
days = 30
rate = 0.15
daily_kwh = watts * hours / 1000.0
total_kwh = daily_kwh * days
cost = total_kwh * rate
print(f"Worked example: watts {watts}, hours per day {hours}, days {days} and rate {rate} — daily energy {fmt(daily_kwh)} kilowatt-hours, total energy {fmt(total_kwh)} kilowatt-hours, cost {fmt(cost)} dollars.")
print(f"Equation: cost = {watts} x {hours} x {days} / 1000 x {rate} = {fmt(cost)}.")
