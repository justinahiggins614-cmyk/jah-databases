"""Demo program for the Heat Transfer Calculator Database (heat-transfer-calculator-signature).
Run: python3 demo-heat-transfer-calculator-signature.py
The calculator computes from the numbers given.
"""
# heat-transfer-calculator-signature record 1: What A Heat Transfer Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: Q = m x c x (T2 - T1); water c = 4186 J/(kg K).")
m = 2
c = 4186
T1 = 293.15
T2 = 303.15
heat = m * c * (T2 - T1)
delta_t = T2 - T1
print(f"Worked example: mass {m}, specific heat {c}, start temperature {T1} and end temperature {T2} — heat {fmt(heat)}, temperature change {fmt(delta_t)}.")
print(f"Equation: heat = {m} x {c} x ({T2} - {T1}) = {fmt(heat)}.")
