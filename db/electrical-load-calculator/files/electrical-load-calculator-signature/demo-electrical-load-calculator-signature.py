"""Demo program for the Electrical Load Calculator Database (electrical-load-calculator-signature).
Run: python3 demo-electrical-load-calculator-signature.py
The calculator computes from the numbers given.
"""
# electrical-load-calculator-signature record 1: What An Electrical Load Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
voltage_v = 120
watts_1 = 600
watts_2 = 300
current_1 = watts_1 / voltage_v
current_2 = watts_2 / voltage_v
total_watts = watts_1 + watts_2
total_current = total_watts / voltage_v
capacity_percent = total_current / 16 * 100
print(f"Worked example: voltage {voltage_v} volts, first load {watts_1} watts and second load {watts_2} watts — first current {fmt(current_1)} amperes, second current {fmt(current_2)} amperes, total load {fmt(total_watts)} watts, total current {fmt(total_current)} amperes, capacity used {fmt(capacity_percent)} percent.")
print(f"Equation: total current = {watts_1} + {watts_2} over {voltage_v} = {fmt(total_current)}.")
