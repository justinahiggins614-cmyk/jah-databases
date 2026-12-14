"""Demo program for the Engineering Torque Calculator Database (engineering-torque-calculator-signature).
Run: python3 demo-engineering-torque-calculator-signature.py
The calculator computes from the numbers given.
"""
# engineering-torque-calculator-signature record 1: What An Engineering Torque Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
force_n = 50
arm_m = 0.4
angle_deg = 30
torque = force_n * arm_m * math.sin(math.radians(angle_deg))
max_torque = force_n * arm_m
perp_force = force_n * math.sin(math.radians(angle_deg))
print(f"Worked example: force {force_n} newtons, lever arm {arm_m} metres and angle {angle_deg} degrees — torque {fmt(torque)} newton-metres, maximum torque {fmt(max_torque)} newton-metres, perpendicular force {fmt(perp_force)} newtons.")
print(f"Equation: torque = {force_n} x {arm_m} x sin({angle_deg}) = {fmt(torque)}.")
