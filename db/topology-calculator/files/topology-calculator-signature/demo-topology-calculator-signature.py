"""Demo program for the Topology Calculator Database (topology-calculator-signature).
Run: python3 demo-topology-calculator-signature.py
The calculator computes from the numbers given.
"""
# topology-calculator-signature record 1: What A Topology Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
R = 5
r = 1
surface_area = 4 * math.pi * math.pi * R * r
volume = 2 * math.pi * math.pi * R * r * r
genus = 1
euler_characteristic = 0
print(f"Worked example: torus of major radius {R} and minor radius {r} — surface area {fmt(surface_area)}, volume {fmt(volume)}, genus {fmt(genus)}, Euler characteristic {fmt(euler_characteristic)}.")
print(f"Equation: surface area = 4 x pi^2 x {R} x {r} = {fmt(surface_area)}.")
