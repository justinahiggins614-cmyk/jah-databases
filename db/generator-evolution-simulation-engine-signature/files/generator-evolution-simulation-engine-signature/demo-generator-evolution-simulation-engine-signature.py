"""Demo program for the Generator Evolution Simulation Engine Database (generator-evolution-simulation-engine-signature).
Run: python3 demo-generator-evolution-simulation-engine-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
import random, math
generations = 7
population = 16
measurements = generations * population
rng = random.Random(25)
total_fitness = 0.0
for _ in range(measurements):
    total_fitness += rng.random()
mean_fitness = float("%.6f" % (total_fitness / measurements))
total_fitness = float("%.6f" % total_fitness)
error_bound = 0.5 / math.sqrt(measurements)
print("generations:", generations)
print("population:", population)
print("measurements:", measurements)
print("total fitness:", _fmt(total_fitness))
print("mean fitness:", _fmt(mean_fitness))
print("square root of measurements:", _fmt(math.sqrt(measurements)))
print("error bound:", _fmt(error_bound))
