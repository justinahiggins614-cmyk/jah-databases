"""Demo program for the Frequency Calculator Database (frequency-calculator-signature).
Run: python3 demo-frequency-calculator-signature.py
The calculator computes from the numbers given.
"""
# frequency-calculator-signature record 1: What A Frequency Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: frequency = 1 / period; wavelength = wave speed x period; angular frequency = 2 x pi x frequency.")
T = 0.5
v = 340
frequency = 1 / T
wavelength = v * T
angular_frequency = 2 * math.pi * frequency
print(f"Worked example: period {T} and wave speed {v} — frequency {fmt(frequency)}, wavelength {fmt(wavelength)}, angular frequency {fmt(angular_frequency)}.")
print(f"Equation: frequency = 1 / {T} = {fmt(frequency)}.")
