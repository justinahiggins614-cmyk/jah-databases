from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a=Fraction('1')
left='e^(-|t|)' if a==1 else ('e^(-|t|/2)' if a==Fraction(1,2) else 'e^(-'+fr(a)+'|t|)')
print(f"Fourier transform of {left} is {fr(2*a)}/({fr(a*a)}+w^2)")
