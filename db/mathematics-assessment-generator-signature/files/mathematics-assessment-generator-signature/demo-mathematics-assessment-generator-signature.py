from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
Q = 10
w = [3, 2, 1]
W = sum(w)
base = [Q * wi // W for wi in w]
rem = Q - sum(base)
for i in range(rem):
    base[i] += 1
print("allocation = " + ", ".join(str(x) for x in base))

