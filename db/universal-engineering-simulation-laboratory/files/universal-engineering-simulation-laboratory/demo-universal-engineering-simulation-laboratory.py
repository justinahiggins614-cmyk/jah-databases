"""Demo program for the Universal Engineering Simulation Laboratory Database (universal-engineering-simulation-laboratory).
Run: python3 demo-universal-engineering-simulation-laboratory.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
print("model: logistic-map")
print("formula: x = r*x*(1-x), 20 steps")
print("inputs: r = 3.2, x0 = 0.2, steps = 20")
r = 3.2
x = 0.2
for step in range(19):
    x = r * x * (1 - x)
print("final x:", _fmt(x))
