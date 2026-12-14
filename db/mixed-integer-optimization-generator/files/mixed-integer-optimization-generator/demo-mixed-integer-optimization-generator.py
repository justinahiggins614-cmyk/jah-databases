from fractions import Fraction as F
from itertools import combinations
c=(3, 2); A=[(3, 1), (2, 2)]; b=[11, 17]
best=None
xmax=min(b[i]//A[i][0] for i in range(len(A)) if A[i][0]>0)
for x in range(xmax+1):
    ymax=None; ok=True
    for i in range(len(A)):
        a1,a2=A[i]
        if a2>0:
            v=F(b[i]-a1*x,a2); ymax=v if ymax is None else min(ymax,v)
        elif a2==0 and a1*x>b[i]: ok=False
    if not ok or ymax is None or ymax<0: continue
    y=ymax if c[1]>0 else F(0); v=c[0]*x+c[1]*y
    if best is None or v>best[0]: best=(v,(x,y))
pts=[(F(0),F(0))]
for i in range(len(A)):
    a1,a2=A[i]
    if a1>0: pts.append((F(b[i],a1),F(0)))
    if a2>0: pts.append((F(0),F(b[i],a2)))
for i,j in combinations(range(len(A)),2):
    a1,a2=A[i]; c1,c2=A[j]; det=a1*c2-a2*c1
    if det==0: continue
    pts.append((F(b[i]*c2-b[j]*a2,det),F(a1*b[j]-c1*b[i],det)))
feas=[p for p in pts if p[0]>=0 and p[1]>=0 and all(A[i][0]*p[0]+A[i][1]*p[1]<=b[i] for i in range(len(A)))]
rel=max(c[0]*p[0]+c[1]*p[1] for p in feas); gap=rel-best[0]
print(f'best x = {best[1][0]}, y = {float(best[1][1]):.4f}, value = {float(best[0]):.4f}, relaxation bound = {float(rel):.4f}, gap = {float(gap):.4f}')
