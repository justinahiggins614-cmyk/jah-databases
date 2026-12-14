from fractions import Fraction
a = Fraction(1, 2)
b = Fraction(1, 1)
x = Fraction(0, 1)
for _ in range(5):
    x = a * x + b
print("x_5 = " + str(x))
