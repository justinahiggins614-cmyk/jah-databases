"""Demo program for the Molar Mass Calculator Database (molar-mass-calculator-signature).
Run: python3 demo-molar-mass-calculator-signature.py
The calculator computes from the numbers given.
"""
# molar-mass-calculator-signature record 1: What A Molar Mass Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
WEIGHTS = {1: 1.008, 2: 4.0026, 3: 6.94, 4: 9.0122, 5: 10.81, 6: 12.011, 7: 14.007, 8: 15.999, 9: 18.998, 10: 20.18, 11: 22.99, 12: 24.305, 13: 26.982, 14: 28.085, 15: 30.974, 16: 32.06, 17: 35.45, 18: 39.948, 19: 39.098, 20: 40.078}
atomic_number = 8
count = 2
molar_mass = WEIGHTS[atomic_number] * count
mass_kg_per_mol = molar_mass / 1000
mass_two_moles = molar_mass * 2
print(f"Worked example: atomic number {atomic_number} and atom count {count} — molar mass {fmt(molar_mass)} grams per mole, mass {fmt(mass_kg_per_mol)} kilograms per mole, mass of two moles {fmt(mass_two_moles)} grams.")
print(f"Equation: molar mass = atomic weight of element {atomic_number} x {count} = {fmt(molar_mass)}.")
