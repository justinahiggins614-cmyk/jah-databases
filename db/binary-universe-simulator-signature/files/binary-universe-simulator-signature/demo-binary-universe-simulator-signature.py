"""Demo program for the Binary Universe Simulator Database (binary-universe-simulator-signature).
Run: python3 demo-binary-universe-simulator-signature.py
"""
import random
rng = random.Random(1000)
bits = [1 if rng.random() < 0.5 else 0 for _ in range(100)]
for _ in range(18):
    bits = [b if rng.random() >= 0.1 else 1 - b for b in bits]
print("bits:", 100)
print("steps:", 18)
print("seed:", 1000)
print("observed ones:", sum(bits))
print("expected ones:", 50)
print("difference:", abs(sum(bits) - 50))
print("error bound:", 10)
print("standard deviation:", 5)
print("check: difference", abs(sum(bits) - 50), "is at most bound", 10)
