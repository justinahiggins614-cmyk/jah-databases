"""Demo program for the Air Pressure Calculator Database (air-pressure-calculator-signature).
Run: python3 demo-air-pressure-calculator-signature.py
The calculator computes from the numbers given.
"""
# air-pressure-calculator-signature record 1: What An Air Pressure Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: pressure = sea-level pressure x (1 - 0.0000225577 x altitude)^5.25588; pressure in kilopascals = pressure in hectopascals / 10.")
altitude = 1000
sea_level_pressure = 1013.25
pressure_hpa = sea_level_pressure * (1 - 0.0000225577 * altitude) ** 5.25588
pressure_kpa = pressure_hpa / 10
print(f"Worked example: altitude {altitude} and sea-level pressure {sea_level_pressure} — pressure {fmt(pressure_hpa)} hectopascals, pressure {fmt(pressure_kpa)} kilopascals.")
print(f"Equation: pressure = {sea_level_pressure} x (1 - 0.0000225577 x {altitude})^5.25588 = {fmt(pressure_hpa)}.")
