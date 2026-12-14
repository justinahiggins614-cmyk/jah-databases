from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def pt(p):
    return "(" + ", ".join(fr(v) for v in p) + ")"
def mat(m):
    return "[" + ", ".join("[" + ", ".join(fr(v) for v in row) + "]" for row in m) + "]"
p=('1', '2', '3')
h=tuple(list(p)+[1])
print(f"point {pt(p)} in homogeneous coordinates is {pt(h)}")
