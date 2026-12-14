"""Demo program for the Universal Robotics Invention Laboratory Database (universal-robotics-invention-laboratory-signature).
Run: python3 demo-universal-robotics-invention-laboratory-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
experiments = 8
prototypes = 7
seed = 2024
measurements = 120
base_rate = 0.63
import random
rng = random.Random(seed)
successes = 0
for _ in range(measurements):
    if rng.random() < base_rate:
        successes += 1
observed_rate = successes / measurements
error_bound = 0.5 / (measurements ** 0.5)
print("experiments:", experiments)
print("prototypes:", prototypes)
print("seed:", seed)
print("measurements:", measurements)
print("base rate:", _fmt(base_rate))
print("successes:", successes)
print("observed yield:", _fmt(observed_rate))
print("bound numerator:", 0.5)
print("error bound:", _fmt(error_bound))
