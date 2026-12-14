"""Demo program for the Physical Constant Calculator Database (physical-constant-calculator-signature).
Run: python3 demo-physical-constant-calculator-signature.py
The calculator computes from the numbers given.
"""
# physical-constant-calculator-signature record 1: What A Physical Constant Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
mass_kg = 1
frequency_hz = 500000000000000.0
temperature_k = 300
energy_from_mass = mass_kg * 299792458.0 ** 2
energy_from_frequency = 6.62607015e-34 * frequency_hz
energy_from_temperature = 1.380649e-23 * temperature_k
photon_wavelength = 299792458 / frequency_hz
print(f"Worked example: mass {mass_kg} kilograms, frequency {frequency_hz} hertz and temperature {temperature_k} kelvin — energy from mass {fmt(energy_from_mass)} joules, energy from frequency {fmt(energy_from_frequency)} joules, energy from temperature {fmt(energy_from_temperature)} joules, photon wavelength {fmt(photon_wavelength)} metres.")
print(f"Equation: energy from mass = {mass_kg} x c^2 = {fmt(energy_from_mass)}.")
