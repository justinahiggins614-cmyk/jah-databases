from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
counts=[10, 5, 3, 2]
N=sum(counts)
D=Fraction(sum(n*(n-1) for n in counts), N*(N-1))
print(f"Simpson index of counts {', '.join(str(c) for c in counts)} is {fr(D)}")
