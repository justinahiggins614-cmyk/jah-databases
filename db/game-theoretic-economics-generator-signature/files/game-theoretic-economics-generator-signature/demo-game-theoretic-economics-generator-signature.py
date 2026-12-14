from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
row = [[3, 0], [0, 2]]
col = [[2, 0], [0, 3]]
a, b, c, d = row[0][0], row[0][1], row[1][0], row[1][1]
e, f, g, h = col[0][0], col[0][1], col[1][0], col[1][1]
q = Fraction(d - b, a - b - c + d)
p = Fraction(h - g, e - f - g + h)
print("p = " + fr(p) + ", q = " + fr(q))

