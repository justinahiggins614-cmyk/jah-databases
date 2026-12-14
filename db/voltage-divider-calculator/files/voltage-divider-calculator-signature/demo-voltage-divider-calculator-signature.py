"""Demo program for the Voltage Divider Calculator Database (voltage-divider-calculator-signature).
Run: python3 demo-voltage-divider-calculator-signature.py
The calculator computes from the numbers given.
"""
# voltage-divider-calculator-signature record 1: What A Voltage Divider Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
vin = 12
r1 = 1000
r2 = 2000
vout = vin * r2 / (r1 + r2)
current_ma = vin / (r1 + r2) * 1000
ratio = r2 / (r1 + r2)
print(f"Worked example: input voltage {vin} volts, first resistor {r1} ohms and second resistor {r2} ohms — output voltage {fmt(vout)} volts, current {fmt(current_ma)} milliamps, divider ratio {fmt(ratio)}.")
print(f"Equation: output voltage = {vin} x {r2} / ({r1} + {r2}) = {fmt(vout)}.")
