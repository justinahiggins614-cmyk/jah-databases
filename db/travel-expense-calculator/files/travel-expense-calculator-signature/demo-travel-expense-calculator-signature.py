"""Demo program for the Travel Expense Calculator Database (travel-expense-calculator-signature).
Run: python3 demo-travel-expense-calculator-signature.py
The calculator computes from the numbers given.
"""
# travel-expense-calculator-signature record 1: What A Travel Expense Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: total cost = distance in kilometres x rate per kilometre; cost per day = total cost / days.")
distance_km = 500
rate_per_km = 0.5
days = 5
total_cost = distance_km * rate_per_km
daily_cost = total_cost / days
print(f"Worked example: distance {distance_km}, rate per kilometre {rate_per_km} and days {days} — total cost {fmt(total_cost)}, cost per day {fmt(daily_cost)}.")
print(f"Equation: total cost = {distance_km} x {rate_per_km} = {fmt(total_cost)}.")
