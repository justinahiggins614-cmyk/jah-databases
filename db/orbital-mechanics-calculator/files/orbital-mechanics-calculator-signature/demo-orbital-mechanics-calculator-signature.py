"""Demo program for the Orbital Mechanics Calculator Database (orbital-mechanics-calculator-signature).
Run: python3 demo-orbital-mechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# orbital-mechanics-calculator-signature record 1: What An Orbital Mechanics Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
mass_kg = 5.972e+24
radius_m = 6371000
altitude_m = 400000
orbit_radius = radius_m + altitude_m
orbital_velocity = math.sqrt(6.67430e-11 * mass_kg / orbit_radius)
period_seconds = 2 * math.pi * math.sqrt(orbit_radius ** 3 / (6.67430e-11 * mass_kg))
period_hours = period_seconds / 3600
escape_velocity = math.sqrt(2 * 6.67430e-11 * mass_kg / orbit_radius)
print(f"Worked example: central mass {mass_kg} kilograms, body radius {radius_m} metres and altitude {altitude_m} metres — orbit radius {fmt(orbit_radius)} metres, orbital velocity {fmt(orbital_velocity)} metres per second, orbital period {fmt(period_seconds)} seconds, orbital period {fmt(period_hours)} hours, escape velocity {fmt(escape_velocity)} metres per second.")
print(f"Equation: orbital velocity = sqrt(GM / r) = {fmt(orbital_velocity)}.")
