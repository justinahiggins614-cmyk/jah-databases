"""Demo program for the Buoyancy Calculator Database (buoyancy-calculator-signature).
Run: python3 demo-buoyancy-calculator-signature.py
The calculator computes from the numbers given.
"""
# buoyancy-calculator-signature record 1: What A Buoyancy Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
fluid_density = 1000
volume_m3 = 0.5
force_n = fluid_density * volume_m3 * 9.80665
force_kn = force_n / 1000
mass_equiv = fluid_density * volume_m3
g = 9.80665
print(f"Worked example: fluid density {fluid_density} kilograms per cubic metre and displaced volume {volume_m3} cubic metres — buoyant force {fmt(force_n)} newtons, buoyant force {fmt(force_kn)} kilonewtons, displaced mass {fmt(mass_equiv)} kilograms, standard gravity {fmt(g)} metres per second squared.")
print(f"Equation: buoyant force = {fluid_density} x {volume_m3} x 9.80665 = {fmt(force_n)}.")
