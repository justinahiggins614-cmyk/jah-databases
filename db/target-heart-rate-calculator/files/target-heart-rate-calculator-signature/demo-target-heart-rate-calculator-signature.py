"""Demo program for the Target Heart Rate Calculator Database (target-heart-rate-calculator-signature).
Run: python3 demo-target-heart-rate-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# target-heart-rate-calculator-signature record 1: What A Target Heart Rate Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
age = 30
resting_hr = 60
max_hr = 220 - age
target_low = resting_hr + 0.5 * (max_hr - resting_hr)
target_high = resting_hr + 0.85 * (max_hr - resting_hr)
print(f"Worked example: age {age} and resting heart rate {resting_hr} — maximum heart rate {fmt(max_hr)}, target low end {fmt(target_low)}, target high end {fmt(target_high)}.")
print('Equation: Target low = 60 + 0.5 x (220 - 30 - 60) = 125.00000.')
