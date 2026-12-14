from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
counts=[10, 5, 3, 2]; N=sum(counts)
print("Gini impurity of counts " + str(counts) + " is " + fr(1-sum(Fraction(n*n, N*N) for n in counts)))
