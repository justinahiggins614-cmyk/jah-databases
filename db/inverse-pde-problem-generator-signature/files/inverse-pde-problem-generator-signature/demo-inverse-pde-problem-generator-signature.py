from fractions import Fraction as F
u=[F(c,1) for c in [0, 0, 1]]
f=[F(c,1) for c in [0, 0, 1]]
x0=F(1,1)
d2=[u[i]*i*(i-1) for i in range(2,len(u))]
ev=lambda c,x: sum((a*x**k for k,a in enumerate(c)),F(0))
q=(ev(f,x0)+ev(d2,x0))/ev(u,x0)
print(f'recovered coefficient q({x0}) = {q} for u = x^2 and f = x^2')
