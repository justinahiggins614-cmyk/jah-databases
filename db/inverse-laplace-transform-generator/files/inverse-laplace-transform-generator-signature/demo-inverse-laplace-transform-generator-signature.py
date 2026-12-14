from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a=Fraction('1')
left='1/(s+1)' if a==1 else ('1/(s+1/2)' if a==Fraction(1,2) else '1/(s+'+fr(a)+')')
ex='t' if a==1 else ('t/2' if a==Fraction(1,2) else fr(a)+'t')
print(f"inverse Laplace transform of {left} is e^(-{ex})")
