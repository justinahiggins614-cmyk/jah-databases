from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
a = Fraction(127, 5)
b = Fraction(25, 1)
diff = abs(a - b)
ratio = a / b
print("difference = " + fr(diff) + " mm; ratio = " + fr(ratio))

