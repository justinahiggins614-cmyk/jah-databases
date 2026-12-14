"""Demo program for the Autonomous Engineering Laboratory Builder Database (autonomous-engineering-laboratory-builder-signature).
Run: python3 demo-autonomous-engineering-laboratory-builder-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
def _fmt_sig(v):
    return "%.6g" % v
load = 340
length = 2.0
length_cubed = length * length * length
stiffness = 1400
divisor = 48
deflection = load * length_cubed / (divisor * stiffness)
print("load:", load)
print("length:", _fmt(length))
print("length cubed:", _fmt(length_cubed))
print("stiffness:", stiffness)
print("divisor:", divisor)
print("deflection:", _fmt_sig(deflection))
print("final value:", _fmt_sig(deflection))
print("error bound: 5e-08")
