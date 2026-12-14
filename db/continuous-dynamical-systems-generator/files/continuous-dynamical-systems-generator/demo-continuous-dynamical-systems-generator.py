from fractions import Fraction
x0 = Fraction(3, 1)
a = 2
t = 2
e = a * t
xs = ("" if x0 == 1 else str(x0) + "*") + "e^" + str(e)
print("x(2) = " + xs)
