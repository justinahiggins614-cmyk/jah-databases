"""Demo program for the Countdown Calculator + Days Until Calculator Mix Database (countdown-days-until-calculator-signature).
Run: python3 demo-countdown-days-until-calculator-signature.py
The calculator computes from the numbers given.
"""
# countdown-days-until-calculator-signature record 1: What A Countdown Calculator + Days Until Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
start = 100
target = 465
days_until = target - start
weeks_until = (target - start) / 7
hours_until = (target - start) * 24
print(f"Worked example: start day {start} and target day {target} — days until {fmt(days_until)}, weeks until {fmt(weeks_until)}, hours until {fmt(hours_until)}.")
print(f"Equation: days until = {target} - {start} = {fmt(days_until)}.")
