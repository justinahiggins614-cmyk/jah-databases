"""Demo program for the Wavelength Calculator Database (wavelength-calculator-signature).
Run: python3 demo-wavelength-calculator-signature.py
The calculator computes from the numbers given.
"""
# wavelength-calculator-signature record 1: What A Wavelength Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: wavelength = wave speed / frequency; period = 1 / frequency.")
v = 343
f = 440
wavelength = v / f
period = 1 / f
print(f"Worked example: wave speed {v} and frequency {f} — wavelength {fmt(wavelength)}, period {fmt(period)}.")
print(f"Equation: wavelength = {v} / {f} = {fmt(wavelength)}.")
