"""Demo program for the Thermodynamic Limit Explorer Database (thermodynamic-limit-explorer).
Run: python3 demo-thermodynamic-limit-explorer.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
import math
from fractions import Fraction
particles = 6
up_spins = 2
states_per_particle = 2
down_spins = particles - up_spins
energy = 2 * up_spins - particles
microstates = math.comb(particles, up_spins)
per_particle = Fraction(energy, particles)
print("particles:", particles)
print("up spins:", up_spins)
print("states per particle:", states_per_particle)
print("down spins:", down_spins)
print("energy:", energy)
print("microstates:", microstates)
print("per-particle numerator:", per_particle.numerator)
print("per-particle denominator:", per_particle.denominator)
print("per-particle decimal:", _fmt(energy / particles))
