from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
c=340; f=170
lam=Fraction(c,f)
print('wavelength for sound speed %d and frequency %d is %s m' % (c, f, fr(lam)))
