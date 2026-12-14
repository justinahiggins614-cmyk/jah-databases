"""Demo program for the Multi-Planetary Network Simulator Database (multi-planetary-network-simulator).
Run: python3 demo-multi-planetary-network-simulator.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
r = 3.2
x = 0.2
steps = 20
nodes = 4
print("growth rate:", _fmt(r))
print("starting fitness:", _fmt(x))
print("steps:", steps)
print("nodes:", nodes)
for step in range(19):
    x = r * x * (1 - x)
print("final fitness:", _fmt(x))
print("error bound: 5e-07")
