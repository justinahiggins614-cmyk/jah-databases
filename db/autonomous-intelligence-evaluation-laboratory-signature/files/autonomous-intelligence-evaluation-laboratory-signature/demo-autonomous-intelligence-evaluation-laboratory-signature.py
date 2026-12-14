"""Demo program for the Autonomous Intelligence Evaluation Laboratory Database (autonomous-intelligence-evaluation-laboratory-signature).
Run: python3 demo-autonomous-intelligence-evaluation-laboratory-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
measurements = 33
seed = 1024
threshold = 63
successes = 0
for k in range(measurements):
    x = (1103515245 * (seed + k) + 12345) % 2147483648
    if x % 100 < threshold:
        successes += 1
failures = measurements - successes
print("measurements:", measurements)
print("seed:", seed)
print("threshold:", threshold)
print("successes:", successes)
print("failures:", failures)
print("success rate:", _fmt(successes / measurements))
print("error bound: 0.0870388")
