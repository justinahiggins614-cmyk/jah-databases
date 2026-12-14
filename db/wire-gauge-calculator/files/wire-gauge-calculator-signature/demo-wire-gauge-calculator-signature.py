"""Demo program for the Wire Gauge Calculator Database (wire-gauge-calculator-signature).
Run: python3 demo-wire-gauge-calculator-signature.py
The calculator computes from the numbers given.
"""
# wire-gauge-calculator-signature record 1: What A Wire Gauge Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
awg = 12
length_m = 5
diameter_mm = 0.127 * 92 ** ((36 - awg) / 39)
area_mm2 = math.pi * (diameter_mm / 2) * (diameter_mm / 2)
resistance_ohms = 0.0168 * length_m / area_mm2
print(f"Worked example: wire gauge {awg} AWG and length {length_m} metres — diameter {fmt(diameter_mm)} millimetres, cross-sectional area {fmt(area_mm2)} square millimetres, resistance {fmt(resistance_ohms)} ohms.")
print(f"Equation: diameter = 0.127 x 92^((36 - {awg})/39) = {fmt(diameter_mm)}.")
