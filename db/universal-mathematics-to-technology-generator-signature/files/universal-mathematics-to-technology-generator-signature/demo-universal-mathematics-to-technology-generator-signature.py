"""Demo program for the Universal Mathematics-to-Technology Generator Database (universal-mathematics-to-technology-generator-signature).
Run: python3 demo-universal-mathematics-to-technology-generator-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
print("design: Pendulum Clock")
print("formula: T = 2*pi*sqrt(L/g)")
print("inputs: L = 0.25 m, g = 9.81 m/s^2")
value = 2 * 3.141592653589793 * (0.25 / 9.81) ** 0.5
print("T: " + _fmt(value) + " seconds")
