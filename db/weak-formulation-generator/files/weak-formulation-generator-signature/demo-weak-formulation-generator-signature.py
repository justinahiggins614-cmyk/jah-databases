from fractions import Fraction as F
u=[F(c,1) for c in [0, 1, -1]]
f=[F(c,1) for c in [2]]
v=[F(c,1) for c in [0, 1, -1]]
dv=lambda c: [c[i]*i for i in range(1,len(c))]
mul=lambda a,b: [sum((a[i]*b[k-i] for i in range(max(0,k-len(b)+1),min(k+1,len(a)))),F(0)) for k in range(len(a)+len(b)-1)]
int01=lambda c: sum((a/(k+1) for k,a in enumerate(c)),F(0))
lhs=int01(mul(dv(u),dv(v)))
print(f'weak form holds for u = x - x^2 and v = x - x^2: both sides = {lhs}')
