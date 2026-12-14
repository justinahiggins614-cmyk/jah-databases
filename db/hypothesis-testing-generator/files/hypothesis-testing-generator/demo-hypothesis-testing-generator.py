import math
from fractions import Fraction
mean, mu0, sigma, n = Fraction(13, 2), Fraction(5, 1), Fraction(2, 1), 16
se = sigma / math.isqrt(n)
z = (mean - mu0) / se
print(f"z = {z}, critical value = 1.96, decision: reject the null hypothesis at the 5 percent level. This decision is a conjecture, not a proof.")
