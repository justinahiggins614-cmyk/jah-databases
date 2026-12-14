import math
from fractions import Fraction
points = [(0, 0), (1, 1), (2, 2), (3, 3)]
n = len(points)
sx = sum(p[0] for p in points); sy = sum(p[1] for p in points)
sxy = sum(p[0]*p[1] for p in points); sxx = sum(p[0]*p[0] for p in points); syy = sum(p[1]*p[1] for p in points)
Sxy = n*sxy - sx*sy; Sxx = n*sxx - sx*sx; Syy = n*syy - sy*sy
r2 = Fraction(Sxy*Sxy, Sxx*Syy)
r = Fraction(math.isqrt(r2.numerator), math.isqrt(r2.denominator))
print(f"r = {r if Sxy >= 0 else -r}")
