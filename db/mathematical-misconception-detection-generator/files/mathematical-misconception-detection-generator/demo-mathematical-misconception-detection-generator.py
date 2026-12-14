from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
a = 2
b = 3
c = 4
s = 20
correct = a + b * c
misc = (a + b) * c
verdict = "order-of-operations" if s == misc else ("none" if s == correct else "unclassified")
print("misconception = " + verdict)

