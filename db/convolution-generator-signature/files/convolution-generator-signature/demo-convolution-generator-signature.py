from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
f=[1, 2, 3]; g=[1, 1]
c=[sum(f[i]*g[k-i] for i in range(len(f)) if 0<=k-i<len(g)) for k in range(len(f)+len(g)-1)]
print(f"convolution of {f} with {g} is {c}")
