import math
from fractions import Fraction
values = [-1, -1, 1, 1]
n = len(values)
mean = Fraction(sum(values), n)
var = sum(Fraction((v - mean) ** 2) for v in values) / n
se = Fraction(math.isqrt(var.numerator), math.isqrt(var.denominator) * math.isqrt(n))
print(f"standard error = {se}")
