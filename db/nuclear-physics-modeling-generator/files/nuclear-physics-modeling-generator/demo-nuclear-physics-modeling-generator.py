from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
N0=8000; k=3
N=Fraction(N0, 2**k)
print('after %d half-lives, %s of %d nuclei remain' % (k, fr(N), N0))
