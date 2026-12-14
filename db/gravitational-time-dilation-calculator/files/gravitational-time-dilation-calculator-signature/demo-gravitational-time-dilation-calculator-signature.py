"""Demo program for the Gravitational Time Dilation Calculator Database (gravitational-time-dilation-calculator-signature).
Run: python3 demo-gravitational-time-dilation-calculator-signature.py
The calculator computes from the numbers given.
"""
# gravitational-time-dilation-calculator-signature record 1: What A Gravitational Time Dilation Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
M = 5.972e+24
r = 6371000
t = 3600
schwarzschild_radius = 2 * 6.67430e-11 * M / 299792458 ** 2
factor = math.sqrt(1 - schwarzschild_radius / r)
dilated_time = t * factor
print(f"Worked example: mass {M} kilograms, radius {r} metres and time {t} seconds — time factor {fmt(factor)}, dilated time {fmt(dilated_time)} seconds, Schwarzschild radius {fmt(schwarzschild_radius)} metres.")
print(f"Equation: dilated time = {t} x sqrt(1 - 2GM/rc^2) = {fmt(dilated_time)}.")
