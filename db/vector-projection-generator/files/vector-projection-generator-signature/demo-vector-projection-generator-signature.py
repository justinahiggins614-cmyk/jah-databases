from fractions import Fraction
a = (3, 4, 0)
b = (1, 0, 0)
d = a[0]*b[0] + a[1]*b[1] + a[2]*b[2]
n = b[0]*b[0] + b[1]*b[1] + b[2]*b[2]
f = Fraction(d, n)
def fmt(v):
    v = Fraction(v)
    return str(v.numerator) if v.denominator == 1 else f"{v.numerator}/{v.denominator}"
p = "(" + ", ".join(fmt(f*b[i]) for i in range(3)) + ")"
print(f"The projection of {a} onto {b} is {p}.")
