from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
P=Fraction('25'); T=Fraction('100')
print(f"protected {fr(P)} of {fr(T)} gives reserve fraction {fr(P/T)}")
