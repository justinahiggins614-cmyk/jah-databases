"""Demo program for the Physics-to-Technology Invention Generator Database (physics-to-technology-invention-generator-signature).
Run: python3 demo-physics-to-technology-invention-generator-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
print("design: momentum")
print("formula: p = mass * velocity")
print("mass: 7")
print("velocity: 8")
print("momentum: " + _fmt(56))
print("check: 7 * 8 = 56")
