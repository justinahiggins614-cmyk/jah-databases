"""Demo program for the Resistor Calculator Database (resistor-calculator-signature).
Run: python3 demo-resistor-calculator-signature.py
The calculator computes from the numbers given.
"""
# resistor-calculator-signature record 1: What A Resistor Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
voltage_v = 12
current_a = 2
resistance_ohms = voltage_v / current_a
resistance_kohms = resistance_ohms / 1000
power_w = voltage_v * current_a
print(f"Worked example: voltage {voltage_v} volts and current {current_a} amps — resistance {fmt(resistance_ohms)} ohms, resistance {fmt(resistance_kohms)} kilohms, power {fmt(power_w)} watts.")
print(f"Equation: resistance = {voltage_v} / {current_a} = {fmt(resistance_ohms)}.")
