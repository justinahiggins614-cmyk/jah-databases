"""Demo program for the Seed Rate Calculator Database (seed-rate-calculator-signature).
Run: python3 demo-seed-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# seed-rate-calculator-signature record 1: What A Seed Rate Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: seed = area x seeding rate (kilograms); bags = seed / bag weight. One hectare is 10000 square metres.")
area_ha = 10
rate = 180
bag_kg = 25
seed_kg = area_ha * rate
bags = seed_kg / bag_kg
print(f"Worked example: area {area_ha}, seeding rate {rate} and bag weight {bag_kg} — seed {fmt(seed_kg)}, bags {fmt(bags)}.")
print(f"Equation: seed = {area_ha} x {rate} = {fmt(seed_kg)}.")
