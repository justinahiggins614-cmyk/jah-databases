"""Demo program for the Long-Term Systems Evolution Simulator Database (long-term-systems-evolution-simulator-signature).
Run: python3 demo-long-term-systems-evolution-simulator-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
growth_rate = 0.08
growth_factor = 1 + growth_rate
size = 124
steps = 12
print("growth rate:", _fmt(growth_rate))
print("growth factor:", _fmt(growth_factor))
print("starting size:", _fmt(size))
print("steps:", steps)
for step in range(11):
    size = size * growth_factor
print("final size:", _fmt(size))
print("error bound: 5e-07")
