"""Demo program for the Ohm's Law Calculator Database (ohms-law-calculator-signature).
Run: python3 demo-ohms-law-calculator-signature.py
The calculator computes from the numbers given.
"""
# ohms-law-calculator-signature record 1: What An Ohm's Law Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
I = 2
R = 5
voltage = I * R
power = I * I * R
print(f"Worked example: current {I} and resistance {R} — voltage {fmt(voltage)} volts, power {fmt(power)} watts.")
print(f"Equation: voltage = {I} x {R} = {fmt(voltage)}.")
