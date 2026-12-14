"""Demo program for the VO2 Max Calculator Database (vo2-max-calculator-signature).
Run: python3 demo-vo2-max-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# vo2-max-calculator-signature record 1: What A VO2 Max Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
age = 30
resting_hr = 60
max_hr = 220 - age
vo2max = 15.3 * max_hr / resting_hr
print(f"Worked example: age {age} and resting heart rate {resting_hr} — maximum heart rate {fmt(max_hr)}, VO2 max {fmt(vo2max)}.")
print('Equation: VO2 max = 15.3 x (220 - 30) / 60 = 48.45000.')
