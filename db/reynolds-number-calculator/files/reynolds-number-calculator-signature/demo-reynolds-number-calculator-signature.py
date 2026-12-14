"""Demo program for the Reynolds Number Calculator Database (reynolds-number-calculator-signature).
Run: python3 demo-reynolds-number-calculator-signature.py
The calculator computes from the numbers given.
"""
# reynolds-number-calculator-signature record 1: What A Reynolds Number Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: Reynolds number = density x velocity x diameter / viscosity; critical velocity = 2000 x viscosity / (density x diameter).")
rho = 1000
v = 1
D = 0.1
mu = 0.001
reynolds = rho * v * D / mu
critical_velocity = 2000 * mu / (rho * D)
print(f"Worked example: density {rho}, velocity {v}, diameter {D} and viscosity {mu} — Reynolds number {fmt(reynolds)}, critical velocity {fmt(critical_velocity)}.")
print(f"Equation: Reynolds number = {rho} x {v} x {D} / {mu} = {fmt(reynolds)}.")
