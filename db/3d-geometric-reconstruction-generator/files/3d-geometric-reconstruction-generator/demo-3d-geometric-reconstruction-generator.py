from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
from math import isqrt
def dot(a,b): return sum(Fraction(x)*Fraction(y) for x,y in zip(a,b))
def sub(a,b): return tuple(Fraction(x)-Fraction(y) for x,y in zip(a,b))
def cross(a,b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
def fmt(p): return "(" + ", ".join(fr(x) for x in p) + ")"
def sqrtrat(x):
    n=isqrt(x.numerator); d=isqrt(x.denominator)
    assert n*n==x.numerator and d*d==x.denominator, "not a perfect square"
    return Fraction(n,d)
P=(0, 0, 0); Q=(1, 0, 0); R=(0, 1, 0)
u=sub(Q,P); v=sub(R,P); n=cross(u,v); d=dot(n,P)
import math
g=0
for x in (int(n[0]),int(n[1]),int(n[2]),int(d)): g=math.gcd(g,x)
a,b,c,dd=(int(n[0])//g,int(n[1])//g,int(n[2])//g,int(d)//g) if g>1 else (int(n[0]),int(n[1]),int(n[2]),int(d))
if a<0 or (a==0 and b<0) or (a==0 and b==0 and c<0): a,b,c,dd=-a,-b,-c,-dd
terms=[]
for val,nm in ((a,'x'),(b,'y'),(c,'z')):
    if val!=0: terms.append((val,nm))
s=''
for k,(val,nm) in enumerate(terms):
    t=nm if abs(val)==1 else f'{abs(val)}{nm}'
    s=(('-' if val<0 else '')+t) if k==0 else s+((' - ' if val<0 else ' + ')+t)
print(f"the plane through {P}, {Q} and {R} is {s} = {dd}")
