from fractions import Fraction
values = [1, 2, 3, 4, 5, 6]
probs = [Fraction(1, 6), Fraction(1, 6), Fraction(1, 6), Fraction(1, 6), Fraction(1, 6), Fraction(1, 6)]
mean = sum(v * p for v, p in zip(values, probs))
mean_sq = sum(v * v * p for v, p in zip(values, probs))
print(f"Var(X) = {mean_sq - mean * mean}")
