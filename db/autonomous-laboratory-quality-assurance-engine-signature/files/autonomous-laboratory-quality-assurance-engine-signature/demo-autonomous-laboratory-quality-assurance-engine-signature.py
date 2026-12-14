"""Demo program for the Autonomous Laboratory Quality Assurance Engine Database (autonomous-laboratory-quality-assurance-engine-signature).
Run: python3 demo-autonomous-laboratory-quality-assurance-engine-signature.py
"""
label = "Assurance run 25: 7*(35*(35-1)/2)"
print("record:", label)
formula = "7*(35*(35-1)/2)"
print("formula:", formula)
samples = 35
trials = 7
seed = 10824
pairs = samples * (samples - 1) // 2
measurements = trials * pairs
def run(seed):
    state = seed
    outcomes = [1 if i < samples // 3 else 0 for i in range(samples)]
    for _ in range(measurements):
        state = (state * 48271) % 2147483647
        a = state % samples
        state = (state * 48271) % 2147483647
        b = state % samples
        if a != b:
            outcomes[a] = outcomes[b]
    return sum(outcomes)
count = run(seed)
rerun = run(seed)
fraction = count / samples
import math
bound = 0.5 / math.sqrt(measurements)
print("checks:", samples)
print("assurance rounds:", trials)
print("pairs:", pairs)
print("passing count:", count)
print("success fraction:", fraction)
print("error bound:", bound)
print("rerun count:", rerun)
print("value:", measurements)
second = 0
for _ in range(trials):
    second += pairs
print("second method value:", second)
print("methods agree:", measurements == second and count == rerun)
