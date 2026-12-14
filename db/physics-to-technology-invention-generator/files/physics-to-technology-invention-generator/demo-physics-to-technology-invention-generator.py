"""Demo program for the Physics-to-Technology Invention Generator Database (physics-to-technology-invention-generator).
Run: python3 demo-physics-to-technology-invention-generator.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
print("design: momentum")
print("formula: p = mass * velocity")
print("mass: 3")
print("velocity: 4")
print("momentum: " + _fmt(12))
print("check: 3 * 4 = 12")
