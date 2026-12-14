"""Demo program for the Water Pressure Calculator Database (water-pressure-calculator-signature).
Run: python3 demo-water-pressure-calculator-signature.py
The calculator computes from the numbers given.
"""
# water-pressure-calculator-signature record 1: What A Water Pressure Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: pressure in pascals = density x 9.81 x depth; pressure in kilopascals = pressure in pascals / 1000; gravity = 9.81 m/s^2.")
depth_m = 10
density = 1000
pressure_pa = density * 9.81 * depth_m
pressure_kpa = pressure_pa / 1000
print(f"Worked example: depth {depth_m} and density {density} — pressure {fmt(pressure_pa)} pascals, pressure {fmt(pressure_kpa)} kilopascals.")
print(f"Equation: pressure = {density} x 9.81 x {depth_m} = {fmt(pressure_pa)}.")
