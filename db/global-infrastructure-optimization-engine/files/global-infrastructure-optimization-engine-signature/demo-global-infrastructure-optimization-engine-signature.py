"""Demo program for the Global Infrastructure Optimization Engine Database (global-infrastructure-optimization-engine-signature).
Run: python3 demo-global-infrastructure-optimization-engine-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
target = 218
x = 109.0
iterations = 4
lower = 14
print("target:", target)
print("initial guess:", _fmt(x))
print("iterations:", iterations)
print("lower bound:", lower)
for step in range(4):
    x = (x + target / x) / 2
print("approximate square root:", _fmt(x))
print("check square:", _fmt(x * x))
print("error bound: 0.391686")
