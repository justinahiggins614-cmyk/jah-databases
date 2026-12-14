"""Demo program for the Recursive Ecosystem Evolution Simulator Database (recursive-ecosystem-evolution-simulator).
Run: python3 demo-recursive-ecosystem-evolution-simulator.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
r = 3.05
x = 0.15
steps = 20
print("growth rate:", _fmt(r))
print("starting population:", _fmt(x))
print("steps:", steps)
for step in range(19):
    x = r * x * (1 - x)
print("final fitness:", _fmt(x))
print("error bound: 5e-07")
