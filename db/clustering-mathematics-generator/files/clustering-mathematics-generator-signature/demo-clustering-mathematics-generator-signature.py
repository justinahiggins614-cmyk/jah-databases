from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
pts=[[0, 0], [2, 0], [0, 2], [2, 2]]; n=len(pts); c=[sum(Fraction(p[i]) for p in pts)/n for i in range(len(pts[0]))]
print("within-cluster sum of squares of " + vsl([[Fraction(a) for a in p] for p in pts]) + " is " + fr(sum(sum((Fraction(a)-b)**2 for a,b in zip(p,c)) for p in pts)))
