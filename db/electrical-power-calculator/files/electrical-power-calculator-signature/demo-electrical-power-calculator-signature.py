"""Demo program for the Electrical Power Calculator Database (electrical-power-calculator-signature).
Run: python3 demo-electrical-power-calculator-signature.py
The calculator computes from the numbers given.
"""
# electrical-power-calculator-signature record 1: What An Electrical Power Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
voltage_v = 12
current_a = 2
power_w = voltage_v * current_a
power_kw = power_w / 1000
resistance = voltage_v / current_a
print(f"Worked example: voltage {voltage_v} volts and current {current_a} amps — power {fmt(power_w)} watts, power {fmt(power_kw)} kilowatts, resistance {fmt(resistance)} ohms.")
print(f"Equation: power = {voltage_v} x {current_a} = {fmt(power_w)}.")
