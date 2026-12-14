"""Demo program for the Exoskeleton Dynamics Architect Database (exoskeleton-dynamics-architect-signature).
Run: python3 demo-exoskeleton-dynamics-architect-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
joints = 3
load = 30
seed = 1024
measurements = 80
base_rate = 0.7
import random
rng = random.Random(seed)
successes = 0
for _ in range(measurements):
    if rng.random() < base_rate:
        successes += 1
observed_rate = successes / measurements
error_bound = 0.5 / (measurements ** 0.5)
print("joints:", joints)
print("load units:", load)
print("seed:", seed)
print("measurements:", measurements)
print("base rate:", _fmt(base_rate))
print("successes:", successes)
print("observed rate:", _fmt(observed_rate))
print("bound numerator:", 0.5)
print("error bound:", _fmt(error_bound))
