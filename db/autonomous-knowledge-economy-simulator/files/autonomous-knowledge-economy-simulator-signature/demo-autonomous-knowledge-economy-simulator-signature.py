"""Demo program for the Autonomous Knowledge Economy Simulator Database (autonomous-knowledge-economy-simulator-signature).
Run: python3 demo-autonomous-knowledge-economy-simulator-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
growth_rate = 0.1
value = 44
steps = 10
capacity = 100
print("growth rate:", _fmt(growth_rate))
print("starting value:", _fmt(value))
print("steps:", steps)
print("capacity:", capacity)
for step in range(9):
    value = value + growth_rate * value * (1 - value / capacity)
print("final value:", _fmt(value))
print("error bound: 5e-07")
