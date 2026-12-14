from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
path=[[0, 0], [1, 0], [1, 1]]
print("geodesic squared length of " + vsl([[Fraction(a) for a in p] for p in path]) + " is " + fr(sum(sum((Fraction(a)-Fraction(b))**2 for a,b in zip(path[i],path[i+1])) for i in range(len(path)-1))))
