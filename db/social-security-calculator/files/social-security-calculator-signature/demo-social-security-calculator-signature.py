"""Demo program for the Social Security Calculator Database (social-security-calculator-signature).
Run: python3 demo-social-security-calculator-signature.py
The calculator computes from the numbers given.
"""
# social-security-calculator-signature record 1: What A Social Security Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
aime = 6000
age = 67
pia = 0.9 * min(aime, 1115) + 0.32 * min(max(aime - 1115, 0), 5606) + 0.15 * max(aime - 6721, 0)
monthly_benefit = pia * (1 - (67 - age) * 0.06 if age < 67 else 1 + (age - 67) * 0.08)
print(f"Worked example: average indexed monthly earnings {aime}, claiming age {age} — primary insurance amount {fmt(pia)}, monthly benefit {fmt(monthly_benefit)}.")
print(f"Equation: monthly benefit = earnings {aime} claimed at age {age} = {fmt(monthly_benefit)}.")
