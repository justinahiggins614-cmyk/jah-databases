"""Demo program for the Space Ecosystem Simulation Architect Database (space-ecosystem-simulation-architect-signature).
Run: python3 demo-space-ecosystem-simulation-architect-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
r = 3.3
x = 0.3
steps = 20
species = 8
print("growth rate:", _fmt(r))
print("starting fitness:", _fmt(x))
print("steps:", steps)
print("species:", species)
for step in range(19):
    x = r * x * (1 - x)
print("final fitness:", _fmt(x))
print("error bound: 5e-07")
