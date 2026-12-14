from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
P=(0, 0); Q=(4, 0)
a=Q[0]-P[0]; b=Q[1]-P[1]; c=(Q[0]**2+Q[1]**2-P[0]**2-P[1]**2)//2
import math
g=0
for v in (a,b,c): g=math.gcd(g,v)
a,b,c=(a//g if g>1 else a, b//g if g>1 else b, c//g if g>1 else c)
if a<0 or (a==0 and b<0): a,b,c=-a,-b,-c
terms=[]
for v,nm in ((a,'x'),(b,'y')):
    if v!=0: terms.append((v,nm))
out=''
for k,(v,nm) in enumerate(terms):
    t=nm if abs(v)==1 else f'{abs(v)}{nm}'
    out=(('-' if v<0 else '')+t) if k==0 else out+((' - ' if v<0 else ' + ')+t)
print(f"the perpendicular bisector of {P} and {Q} is {out} = {c}")
