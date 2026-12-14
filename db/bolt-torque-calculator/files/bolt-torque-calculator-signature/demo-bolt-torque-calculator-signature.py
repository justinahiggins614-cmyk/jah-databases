"""Demo program for the Bolt Torque Calculator Database (bolt-torque-calculator-signature).
Run: python3 demo-bolt-torque-calculator-signature.py
The calculator computes from the numbers given.
"""
# bolt-torque-calculator-signature record 1: What A Bolt Torque Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: K = 0.2 for a lightly oiled steel bolt; 1 foot-pound = 1.35581795 newton metres.")
def _btbl(i):
    K, D, F = i["K"], i["D"], i["F"]
    torque = K * D * F
    return {"torque": torque, "torque_ftlb": torque / 1.35581795}, None
K = 0.2
D = 0.01
F = 20000
res, err = _btbl({'K': K, 'D': D, 'F': F})
torque = res['torque']
torque_ftlb = res['torque_ftlb']
print(f"Worked example: friction factor {K}, bolt diameter {D} metres and preload {F} newtons — torque {fmt(torque)} newton metres, torque {fmt(torque_ftlb)} foot-pounds.")
print(f"Equation: torque = {K} x {D} x {F} = {fmt(torque)}.")
