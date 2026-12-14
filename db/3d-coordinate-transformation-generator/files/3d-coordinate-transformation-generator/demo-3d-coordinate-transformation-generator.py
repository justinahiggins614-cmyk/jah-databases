from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def pt(p):
    return "(" + ", ".join(fr(v) for v in p) + ")"
def mat(m):
    return "[" + ", ".join("[" + ", ".join(fr(v) for v in row) + "]" for row in m) + "]"
p=(1, 2, 3); v=(4, 5, 6)
q=tuple(p[i]+v[i] for i in range(3))
print(f"point {pt(p)} translated by {pt(v)} is {pt(q)}")
