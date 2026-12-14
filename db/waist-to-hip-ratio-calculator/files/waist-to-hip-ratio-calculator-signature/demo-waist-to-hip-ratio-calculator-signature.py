"""Demo program for the Waist-to-Hip Ratio Calculator Database (waist-to-hip-ratio-calculator-signature).
Run: python3 demo-waist-to-hip-ratio-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# waist-to-hip-ratio-calculator-signature record 1: What A Waist-to-Hip Ratio Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
waist_cm = 80
hip_cm = 100
ratio = waist_cm / hip_cm
diff_cm = waist_cm - hip_cm
print(f"Worked example: waist {waist_cm} cm and hip {hip_cm} cm — waist-to-hip ratio {fmt(ratio)}, waist minus hip {fmt(diff_cm)} cm.")
print('Equation: Waist-to-hip ratio = 80 / 100 = 0.80000.')
