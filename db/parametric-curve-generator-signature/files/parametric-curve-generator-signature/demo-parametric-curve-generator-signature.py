from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
a = 1
b = 0
c = 0
d = 1
e = 0
f = 0
t = Fraction(1, 2)
x = a * t * t + b * t + c
y = d * t * t + e * t + f
print("point = (" + fr(x) + ", " + fr(y) + ")")

