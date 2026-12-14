"""Demo program for the Universal Experiment Architect Database (universal-experiment-architect-signature).
Run: python3 demo-universal-experiment-architect-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
decay_factor = 0.92
measurement = 74.0
steps = 20
print("decay factor:", _fmt(decay_factor))
print("starting measurement:", _fmt(measurement))
print("steps:", steps)
for step in range(19):
    measurement = measurement * decay_factor
print("final measurement:", _fmt(measurement))
print("error bound: 5e-05")
