from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
k = 10
m = 7
r = 3
n = k + 1
while n % m != r:
    n += 1
print("n = " + str(n))

