"""Demo program for the Cross-Discipline Scientific Discovery Generator Database (cross-discipline-scientific-discovery-generator-signature).
Run: python3 demo-cross-discipline-scientific-discovery-generator-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
print("pairing: Physics and Biology")
print("shared equation: dN/dt = r*N*(1 - N/K)")
print("inputs: r = 0.4, K = 1000, N0 = 50, t = 10")
import math
n = 1000 / (1 + ((1000 - 50) / 50) * math.exp(-0.4 * 10))
print("N after 10 steps:", _fmt(n))
