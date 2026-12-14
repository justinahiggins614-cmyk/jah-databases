"""Demo program for the Weight Loss Calculator Database (weight-loss-calculator-signature).
Run: python3 demo-weight-loss-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# weight-loss-calculator-signature record 1: What A Weight Loss Calculator Is
import math
from datetime import date, timedelta
REF_DATE = date(2026, 1, 1)
def dstr(d):
    return (REF_DATE + timedelta(days=int(round(d)))).isoformat()
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
current = 90
goal = 80
weekly_loss = 0.5
to_lose = current - goal
weeks = to_lose / weekly_loss
daily_deficit = weekly_loss * 7700 / 7
total_deficit = to_lose * 7700
print(f"Worked example: current weight {current} kilograms, goal weight {goal} kilograms, weekly loss {weekly_loss} kilograms a week — weight to lose {fmt(to_lose)} kilograms, weeks to goal {fmt(weeks)}, daily calorie deficit {fmt(daily_deficit)} kilocalories, total calorie deficit {fmt(total_deficit)} kilocalories.")
print(f"Equation: weeks = ({current} - {goal}) / {weekly_loss} = {fmt(weeks)}; one kilogram needs 7700 kilocalories.")
