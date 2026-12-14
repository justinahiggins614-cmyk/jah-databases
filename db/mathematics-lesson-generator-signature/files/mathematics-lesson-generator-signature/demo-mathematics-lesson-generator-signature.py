from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
a = Fraction(1, 2); b = Fraction(1, 3); c = Fraction(1, 4); d = Fraction(1, 2)
print("Lesson: Adding fractions. Objective: add fractions with different denominators. Example: " + fr(a) + " + " + fr(b) + " = " + fr(a + b) + ". Practice: " + fr(c) + " + " + fr(d) + ". Answer: " + fr(c + d) + ".")

