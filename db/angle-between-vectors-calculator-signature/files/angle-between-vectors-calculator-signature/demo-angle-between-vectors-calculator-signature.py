"""Demo program for the Angle Between Vectors Calculator Database (angle-between-vectors-calculator-signature).
Run: python3 demo-angle-between-vectors-calculator-signature.py
"""
import math
u = [1, 0]
v = [0, 1]
dot = sum(a * b for a, b in zip(u, v))
mu = (u[0] ** 2 + u[1] ** 2) ** 0.5
mv = (v[0] ** 2 + v[1] ** 2) ** 0.5
ang = math.degrees(math.acos(max(-1.0, min(1.0, dot / (mu * mv)))))
print(f"The angle between [1, 0] and [0, 1] is {ang:.2f} degrees")
