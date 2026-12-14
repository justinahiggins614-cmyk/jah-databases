"""Demo program for the One-Rep Max Calculator Database (one-rep-max-calculator-signature).
Run: python3 demo-one-rep-max-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# one-rep-max-calculator-signature record 1: What A One-Rep Max Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight_kg = 100
reps = 5
epley = weight_kg * (1 + reps / 30)
brzycki = weight_kg * 36 / (37 - reps)
lombardi = weight_kg * (reps ** 0.1)
print(f"Worked example: weight {weight_kg} kg and {reps} repetitions — Epley maximum {fmt(epley)} kg, Brzycki maximum {fmt(brzycki)} kg, Lombardi maximum {fmt(lombardi)} kg.")
print('Equation: Epley maximum = 100 x (1 + 5 / 30) = 116.66667 kg.')
