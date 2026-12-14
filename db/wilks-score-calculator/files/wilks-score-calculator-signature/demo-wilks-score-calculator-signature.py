"""Demo program for the Wilks Score Calculator Database (wilks-score-calculator-signature).
Run: python3 demo-wilks-score-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# wilks-score-calculator-signature record 1: What A Wilks Score Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
bodyweight_kg = 100
total_kg = 600
sex = 0
coefficient = ((-216.0475144 + 16.2606339 * bodyweight_kg - 0.002388645 * bodyweight_kg * bodyweight_kg - 0.00113732 * bodyweight_kg * bodyweight_kg * bodyweight_kg + 7.01863e-06 * bodyweight_kg * bodyweight_kg * bodyweight_kg * bodyweight_kg - 1.291e-08 * bodyweight_kg * bodyweight_kg * bodyweight_kg * bodyweight_kg * bodyweight_kg) if sex == 0 else (594.31747775582 - 27.23842536447 * bodyweight_kg + 0.82112226871 * bodyweight_kg * bodyweight_kg - 0.00930733913 * bodyweight_kg * bodyweight_kg * bodyweight_kg + 4.731582e-05 * bodyweight_kg * bodyweight_kg * bodyweight_kg * bodyweight_kg - 9.054e-08 * bodyweight_kg * bodyweight_kg * bodyweight_kg * bodyweight_kg * bodyweight_kg))
wilks = total_kg * 500 / coefficient
print(f"Worked example: bodyweight {bodyweight_kg} kg, total {total_kg} kg and sex {sex} — Wilks coefficient {fmt(coefficient)}, Wilks score {fmt(wilks)}.")
print('Equation: Wilks score = 600 x 500 / 821.57243 = 365.15344.')
