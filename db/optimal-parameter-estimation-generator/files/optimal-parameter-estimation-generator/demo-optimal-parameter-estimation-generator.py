from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
pts=[(0, 1), (1, 3), (2, 4), (3, 6)]
n=len(pts)
sx=sum(p[0] for p in pts); sy=sum(p[1] for p in pts)
xbar=Fraction(sx,n); ybar=Fraction(sy,n)
sxx=sum((Fraction(p[0])-xbar)**2 for p in pts)
sxy=sum((Fraction(p[0])-xbar)*(Fraction(p[1])-ybar) for p in pts)
slope=sxy/sxx; inter=ybar-slope*xbar
sse=sum((Fraction(p[1])-(inter+slope*p[0]))**2 for p in pts)
bound=math.sqrt(float(sse/(n-2)))/math.sqrt(float(sxx))
print(f"least-squares fit of {', '.join(f'({a}, {b})' for a,b in pts)} gives slope {fr(slope)} and intercept {fr(inter)}, slope standard-error bound {bound:.6f}")
