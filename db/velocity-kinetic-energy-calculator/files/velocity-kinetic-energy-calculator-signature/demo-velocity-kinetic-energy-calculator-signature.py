"""Demo program for the Velocity Calculator + Kinetic Energy Calculator Mix Database (velocity-kinetic-energy-calculator-signature).
Run: python3 demo-velocity-kinetic-energy-calculator-signature.py
The calculator computes from the numbers given.
"""
# velocity-kinetic-energy-calculator-signature record 1: What A Velocity Calculator + Kinetic Energy Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
m = 2
v = 10
velocity = v
kinetic_energy = 0.5 * m * v ** 2
momentum = m * v
print(f"Worked example: mass {m} kilograms and velocity {v} metres per second — velocity {fmt(velocity)} metres per second, kinetic energy {fmt(kinetic_energy)} joules, momentum {fmt(momentum)} kilogram metres per second.")
print(f"Equation: kinetic energy = 0.5 x {m} x {v}^2 = {fmt(kinetic_energy)}.")
