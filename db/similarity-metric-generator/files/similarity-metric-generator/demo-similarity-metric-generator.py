from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
A=[1, 2, 3]; B=[2, 3, 4]; inter=len(set(A)&set(B)); union=len(set(A)|set(B))
print("Jaccard similarity of " + str(A) + " and " + str(B) + " is " + fr(Fraction(inter, union)))
