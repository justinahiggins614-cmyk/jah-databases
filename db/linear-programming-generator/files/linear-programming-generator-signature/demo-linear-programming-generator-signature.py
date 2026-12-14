from fractions import Fraction as F
from itertools import combinations
c=(3, 2); A=[(1, 1), (2, 1)]; b=[12, 16]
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
vals=sorted(((c[0]*p[0]+c[1]*p[1],p) for p in feas),key=lambda t:(-t[0],t[1][0],t[1][1]))
v,p=vals[0]
print(f'optimum x = {float(p[0]):.4f}, y = {float(p[1]):.4f}, value = {float(v):.4f}')
