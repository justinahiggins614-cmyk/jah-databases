import math
from fractions import Fraction
mean, sigma, n = Fraction(5, 1), Fraction(2, 1), 16
se = sigma / math.isqrt(n)
margin = Fraction(49, 25) * se
print(f"95% confidence interval: ({mean - margin}, {mean + margin})")
