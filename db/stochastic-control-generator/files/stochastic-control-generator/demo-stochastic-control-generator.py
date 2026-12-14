from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a=Fraction('1/2'); V0=Fraction('1'); V=V0; s2=Fraction('1/4'); N=2
for _ in range(N):
    V=a*a*V+s2
print(f"state variance after {N} steps with a={fr(a)}, initial variance {fr(Fraction(V0))} and noise variance {fr(s2)} is {fr(V)}")
