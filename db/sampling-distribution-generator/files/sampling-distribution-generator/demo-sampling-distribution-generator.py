from fractions import Fraction
from collections import Counter
population = [1, 2, 3, 4]
counts = Counter()
for a in population:
    for b in population:
        counts[Fraction(a + b, 2)] += 1
total = len(population) ** 2
print(", ".join(f"P(mean={m})={Fraction(c, total)}" for m, c in sorted(counts.items())))
