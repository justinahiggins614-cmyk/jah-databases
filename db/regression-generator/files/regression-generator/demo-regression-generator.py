from fractions import Fraction
points = [(1, Fraction(2, 1)), (2, Fraction(4, 1)), (3, Fraction(6, 1)), (4, Fraction(8, 1))]
n = len(points)
sx = sum(p[0] for p in points); sy = sum(p[1] for p in points)
sxy = sum(p[0]*p[1] for p in points); sxx = sum(p[0]*p[0] for p in points)
slope = Fraction(n*sxy - sx*sy, n*sxx - sx*sx)
intercept = Fraction(sy, n) - slope * Fraction(sx, n)
print(f"slope = {slope}, intercept = {intercept}")
