"""Demo program for the Stress and Strain Calculator Database (stress-and-strain-calculator-signature).
Run: python3 demo-stress-and-strain-calculator-signature.py
The calculator computes from the numbers given.
"""
# stress-and-strain-calculator-signature record 1: What A Stress and Strain Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
force_n = 10000
area_m2 = 0.001
delta_l_m = 0.0005
length_m = 2
stress_pa = force_n / area_m2
strain = delta_l_m / length_m
youngs_modulus_pa = stress_pa / strain
stress_mpa = stress_pa / 1000000
print(f"Worked example: force {force_n} newtons, area {area_m2} square metres, change in length {delta_l_m} metres and length {length_m} metres — stress {fmt(stress_pa)} pascals, strain {fmt(strain)}, Young's modulus {fmt(youngs_modulus_pa)} pascals, stress {fmt(stress_mpa)} megapascals.")
print(f"Equation: stress = {force_n} / {area_m2} = {fmt(stress_pa)}.")
