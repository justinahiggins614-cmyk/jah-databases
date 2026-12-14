import math
from fractions import Fraction
values = [-1, 1]
probs = [Fraction(1, 2), Fraction(1, 2)]
mean = sum(v * p for v, p in zip(values, probs))
mean_sq = sum(v * v * p for v, p in zip(values, probs))
var = mean_sq - mean * mean
sd = Fraction(math.isqrt(var.numerator), math.isqrt(var.denominator))
print(f"SD(X) = {sd}")
