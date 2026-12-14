"""Demo program for the Gear Ratio Calculator Database (gear-ratio-calculator-signature).
Run: python3 demo-gear-ratio-calculator-signature.py
The calculator computes from the numbers given.
"""
# gear-ratio-calculator-signature record 1: What A Gear Ratio Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: gear ratio = driven teeth / driver teeth; output speed = input speed x driver teeth / driven teeth.")
driver = 12
driven = 36
input_rpm = 120
ratio = driven / driver
output_rpm = input_rpm * driver / driven
print(f"Worked example: driver teeth {driver}, driven teeth {driven} and input speed {input_rpm} — gear ratio {fmt(ratio)}, output speed {fmt(output_rpm)}.")
print(f"Equation: gear ratio = {driven} / {driver} = {fmt(ratio)}.")
