from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
vn=3; vd=5; dt=4
import math
gam=Fraction(vd, math.isqrt(vd*vd-vn*vn))
dt2=Fraction(dt)*gam
print('a moving clock showing %d seconds at %d/%d of light speed corresponds to %s seconds for a resting clock' % (dt, vn, vd, fr(dt2)))
