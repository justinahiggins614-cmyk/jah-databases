"""Demo program for the HVAC Load Calculator Database (hvac-load-calculator-signature).
Run: python3 demo-hvac-load-calculator-signature.py
The calculator computes from the numbers given.
"""
# hvac-load-calculator-signature record 1: What An HVAC Load Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
area = 1000
height = 8
volume = area * height
cooling = area * 25
heating = area * 35
print(f"Worked example: floor area {area} square feet and ceiling height {height} feet — room volume {fmt(volume)} cubic feet, cooling load {fmt(cooling)} heat units per hour, heating load {fmt(heating)} heat units per hour.")
print(f"Equation: cooling load = {area} x 25 = {fmt(cooling)} heat units per hour.")
