"""Demo program for the Mathematical Universe Simulation Generator Database (mathematical-universe-simulation-generator).
Run: python3 demo-mathematical-universe-simulation-generator.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
print("experiment:", 1)
print("measurements:", 100)
x = 12345
heads = 0
for _ in range(100):
    x = (1103515245 * x + 12345) % 2147483648
    heads += (x >> 30) & 1
print("heads:", heads)
print("frequency:", _fmt(heads / 100))
print("bound formula: 0.5 / sqrt(100)")
print("error bound:", _fmt(0.5 / (100 ** 0.5)))
print("square root of measurements:", _fmt(100 ** 0.5))
