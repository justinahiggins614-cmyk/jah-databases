from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a=Fraction('7/3'); b=Fraction('1')
def best(h):
    import math; k0=math.floor(float(a)/float(h))
    return min(((Fraction(k)*h, (Fraction(k)*h-a)**2+b) for k in range(k0-2,k0+3)), key=lambda t: t[1])
xc,fc=best(Fraction(1)); xf,ff=best(Fraction(1,2)); bound=(fc-ff)/ff
print(f"multi-scale minimization of (x-{fr(a)})^2+{fr(b)} gives coarse optimum {fr(fc)} at x={fr(xc)}, refined optimum {fr(ff)} at x={fr(xf)}, approximation ratio bound {fr(bound)}")
