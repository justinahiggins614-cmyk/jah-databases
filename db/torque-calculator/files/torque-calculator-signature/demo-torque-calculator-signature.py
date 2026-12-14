"""Demo program for the Torque Calculator Database (torque-calculator-signature).
Run: python3 demo-torque-calculator-signature.py
The calculator computes from the numbers given.
"""
# torque-calculator-signature record 1: What A Torque Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _torq(i):
    force, arm, angle = i["force"], i["arm"], i["angle"]
    if angle > 180:
        return None, "Angle must be between zero and one hundred eighty degrees."
    s = math.sin(math.radians(angle))
    return {"torque": force * arm * s, "max_torque": force * arm,
            "effective_force": force * s}, None
force = 100
arm = 0.5
angle = 30
res, err = _torq({'force': force, 'arm': arm, 'angle': angle})
torque = res['torque']
max_torque = res['max_torque']
effective_force = res['effective_force']
print(f"Worked example: force {force} newtons, arm {arm} metres, angle {angle} degrees — torque {fmt(torque)} newton-metres, greatest torque {fmt(max_torque)} newton-metres, effective force {fmt(effective_force)} newtons.")
print(f"Equation: torque = {force} x {arm} x sine of {angle} degrees = {fmt(torque)}.")
