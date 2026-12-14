"""Demo program for the Autonomous Chemistry Laboratory Builder Database (autonomous-chemistry-laboratory-builder-signature).
Run: python3 demo-autonomous-chemistry-laboratory-builder-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
def _fmt_sig(v):
    return "%.6g" % v
starting = 1.0
decay_rate = 0.05
kept = 1 - decay_rate
steps = 14
concentration = starting
for step in range(steps):
    concentration = concentration * kept
print("starting concentration:", _fmt(starting))
print("decay rate:", _fmt(decay_rate))
print("kept fraction:", _fmt(kept))
print("steps:", steps)
print("final concentration:", _fmt_sig(concentration))
print("final value:", _fmt_sig(concentration))
print("error bound: 5e-07")
