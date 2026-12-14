"""Demo program for the Ohms Law Calculator + Electrical Power Calculator Mix Database (ohms-law-electrical-power-calculator-signature).
Run: python3 demo-ohms-law-electrical-power-calculator-signature.py
The calculator computes from the numbers given.
"""
# ohms-law-electrical-power-calculator-signature record 1: What An Ohms Law Calculator + Electrical Power Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
V = 12
R = 4
current = V / R
power = V * V / R
conductance = 1 / R
print(f"Worked example: voltage {V} volts and resistance {R} ohms — current {fmt(current)} amperes, power {fmt(power)} watts, conductance {fmt(conductance)} siemens.")
print(f"Equation: current = {V} / {R} = {fmt(current)}.")
