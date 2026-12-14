"""Demo program for the Mathematical Universe Simulation Generator Database (mathematical-universe-simulation-generator-signature).
Run: python3 demo-mathematical-universe-simulation-generator-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
print("experiment:", 1)
print("measurements:", 2500)
x = 12345
heads = 0
for _ in range(2500):
    x = (1103515245 * x + 12345) % 2147483648
    heads += (x >> 30) & 1
print("heads:", heads)
print("frequency:", _fmt(heads / 2500))
print("bound formula: 0.5 / sqrt(2500)")
print("error bound:", _fmt(0.5 / (2500 ** 0.5)))
print("square root of measurements:", _fmt(2500 ** 0.5))
