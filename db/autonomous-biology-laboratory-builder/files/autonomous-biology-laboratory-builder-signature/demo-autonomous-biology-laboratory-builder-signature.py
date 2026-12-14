"""Demo program for the Autonomous Biology Laboratory Builder Database (autonomous-biology-laboratory-builder-signature).
Run: python3 demo-autonomous-biology-laboratory-builder-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
def _fmt_sig(v):
    return "%.6g" % v
starting = 34
growth_rate = 0.1
growth_factor = 1 + growth_rate
steps = 9
count = float(starting)
for step in range(steps):
    count = count * growth_factor
print("starting count:", starting)
print("growth rate:", _fmt(growth_rate))
print("growth factor:", _fmt(growth_factor))
print("steps:", steps)
print("final count:", _fmt_sig(count))
print("final value:", _fmt_sig(count))
print("error bound: 5e-05")
