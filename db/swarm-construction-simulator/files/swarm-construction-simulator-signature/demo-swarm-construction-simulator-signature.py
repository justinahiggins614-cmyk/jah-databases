"""Demo program for the Swarm Construction Simulator Database (swarm-construction-simulator-signature).
Run: python3 demo-swarm-construction-simulator-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
agents = 4
blocks = 10
seed = 24
measurements = 180
base_rate = 0.6799999999999999
import random
rng = random.Random(seed)
successes = 0
for _ in range(measurements):
    if rng.random() < base_rate:
        successes += 1
observed_rate = successes / measurements
error_bound = 0.5 / (measurements ** 0.5)
print("agents:", agents)
print("blocks:", blocks)
print("seed:", seed)
print("measurements:", measurements)
print("base rate:", _fmt(base_rate))
print("successes:", successes)
print("observed rate:", _fmt(observed_rate))
print("bound numerator:", 0.5)
print("error bound:", _fmt(error_bound))
