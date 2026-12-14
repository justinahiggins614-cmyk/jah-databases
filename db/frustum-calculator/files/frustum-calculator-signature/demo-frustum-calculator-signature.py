"""Demo program for the Frustum Calculator Database (frustum-calculator-signature).
Run: python3 demo-frustum-calculator-signature.py
The calculator computes from the numbers given.
"""
# frustum-calculator-signature record 1: What A Frustum Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
R = 4
r = 2
h = 3
slant = math.sqrt(h * h + (R - r) ** 2)
volume = (math.pi * h * (R * R + R * r + r * r)) / 3.0
lateral = math.pi * (R + r) * slant
total = lateral + math.pi * R * R + math.pi * r * r
print(f"Worked example: bottom radius {R}, top radius {r} and height {h} — slant height {fmt(slant)}, volume {fmt(volume)}, lateral area {fmt(lateral)}, total surface area {fmt(total)}.")
print(f"Equation: volume = (1/3) x pi x {h} x ({R}^2 + {R}x{r} + {r}^2) = {fmt(volume)}.")
