"""Demo program for the Hydroelectric Power Calculator Database (hydroelectric-power-calculator-signature).
Run: python3 demo-hydroelectric-power-calculator-signature.py
The calculator computes from the numbers given.
"""
# hydroelectric-power-calculator-signature record 1: What A Hydroelectric Power Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
q = 5
h = 20
e = 85
power_kw = 9.81 * q * h * e / 100
energy_mwh_day = 9.81 * q * h * e / 100 * 24 / 1000
print(f"Worked example: flow {q} cubic metres per second, head {h} metres and efficiency {e} percent — power {fmt(power_kw)} kilowatts, daily energy {fmt(energy_mwh_day)} megawatt-hours.")
print(f"Equation: power = 9.81 x {q} x {h} x {e} / 100 = {fmt(power_kw)}.")
