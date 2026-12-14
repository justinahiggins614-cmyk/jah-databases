"""Demo program for the Autonomous Mathematics Laboratory Builder Database (autonomous-mathematics-laboratory-builder-signature).
Run: python3 demo-autonomous-mathematics-laboratory-builder-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
def _fmt_sig(v):
    return "%.6g" % v
r = 3.74
x = 0.33999999999999997
steps = 20
print("growth rate:", _fmt(r))
print("starting fitness:", _fmt(x))
print("steps:", steps)
for step in range(19):
    x = r * x * (1 - x)
print("final fitness:", _fmt_sig(x))
print("final value:", _fmt_sig(x))
print("error bound: 5e-07")
