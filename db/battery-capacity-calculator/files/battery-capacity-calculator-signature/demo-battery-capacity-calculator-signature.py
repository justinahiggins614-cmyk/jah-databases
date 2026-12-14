"""Demo program for the Battery Capacity Calculator Database (battery-capacity-calculator-signature).
Run: python3 demo-battery-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# battery-capacity-calculator-signature record 1: What A Battery Capacity Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
V = 12
I = 5
t = 2
watt_hours = V * I * t
amp_hours = I * t
power_watts = V * I
print(f"Worked example: voltage {V} volts, current {I} amps and runtime {t} hours — watt-hours {fmt(watt_hours)}, amp-hours {fmt(amp_hours)}, power {fmt(power_watts)} watts.")
print(f"Equation: watt-hours = {V} x {I} x {t} = {fmt(watt_hours)}.")
