from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
points=[(0, 0), (4, 0), (0, 3)]
from itertools import combinations
def d2(p,q): return Fraction((p[0]-q[0])**2+(p[1]-q[1])**2)
def circum(p1,p2,p3):
    (x1,y1),(x2,y2),(x3,y3)=p1,p2,p3
    D=2*(x1*(y2-y3)+x2*(y3-y1)+x3*(y1-y2))
    if D==0: return None
    s1=x1*x1+y1*y1; s2=x2*x2+y2*y2; s3=x3*x3+y3*y3
    return Fraction(s1*(y2-y3)+s2*(y3-y1)+s3*(y1-y2),D), Fraction(s1*(x3-x2)+s2*(x1-x3)+s3*(x2-x1),D)
best=None; bestc=None
for i,j in combinations(range(len(points)),2):
    p,q=points[i],points[j]
    cx=Fraction(p[0]+q[0],2); cy=Fraction(p[1]+q[1],2); r2=d2(p,q)/4
    if all(d2((cx,cy),(Fraction(x),Fraction(y)))<=r2 for x,y in points):
        if best is None or r2<best: best=r2; bestc=(cx,cy)
for i,j,k in combinations(range(len(points)),3):
    cc=circum(points[i],points[j],points[k])
    if cc is None: continue
    cx,cy=cc; r2=d2((cx,cy),(Fraction(points[i][0]),Fraction(points[i][1])))
    if all(d2((cx,cy),(Fraction(x),Fraction(y)))<=r2 for x,y in points):
        if best is None or r2<best: best=r2; bestc=(cx,cy)
print(f"smallest enclosing circle of {'['+', '.join('('+str(x)+', '+str(y)+')' for x,y in points)+']'} has centre ({fr(bestc[0])}, {fr(bestc[1])}) and radius squared {fr(best)}")
