import random
rng = random.Random(42)
heads = 0
for _ in range(100):
    if rng.random() < 0.5: heads += 1
p = heads / 100
se = (p * (1 - p) / 100) ** 0.5
print(f"estimated probability = {p:.4f} from 100 trials, seed 42, standard error = {se:.6f}")
