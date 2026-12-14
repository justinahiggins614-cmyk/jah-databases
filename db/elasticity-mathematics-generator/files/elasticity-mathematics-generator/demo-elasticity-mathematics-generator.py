from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
E=200; en=1; ed=1000
eps=Fraction(en,ed); sig=Fraction(E*en,ed)
print('stress for Young modulus %d GPa and strain %s is %s GPa' % (E, fr(eps), fr(sig)))
