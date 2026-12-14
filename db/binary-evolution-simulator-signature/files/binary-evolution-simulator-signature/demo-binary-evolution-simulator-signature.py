"""Demo program for the Binary Evolution Simulator Database (binary-evolution-simulator-signature).
Run: python3 demo-binary-evolution-simulator-signature.py
"""
import random, math
rng = random.Random(2000)
pop = 40
length = 8
gens = 9
mode = 0
mut = 0.3 if mode == 4 else 0.1
popn = [[1 if rng.random() < 0.5 else 0 for _ in range(length)] for _ in range(pop)]
init = sum(sum(s) for s in popn) / pop
for _ in range(gens):
    if mode == 3:
        popn = [list(rng.choice(popn)) for _ in range(pop)]
    elif mode in (0, 2, 5):
        scored = sorted(popn, key=lambda s: -sum(s))
        parents = scored[:pop // 2]
        popn = [list(parents[j % len(parents)]) for j in range(pop)]
    if mode != 2:
        for s in popn:
            for j in range(length):
                if rng.random() < mut:
                    s[j] = 1 - s[j]
fits = [sum(s) for s in popn]
mean = sum(fits) / pop
var = sum((f - mean) ** 2 for f in fits) / pop
std = math.sqrt(var)
bound = math.ceil(2 * std / math.sqrt(pop) * 1000000) / 1000000.0
if bound == 0:
    bound = 0.000001
print("population:", pop)
print("string length:", length)
print("generations:", gens)
print("seed:", 2000)
print("initial mean fitness:", init)
print("final mean fitness:", mean)
print("fitness spread:", std)
print("error bound:", bound)
print("check: final mean", mean, "with bound", bound)
