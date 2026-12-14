from fractions import Fraction as F
u=[F(c,1) for c in [0, 1, -1]]
f=[F(2,1)]
x0=F(1,2)
d2=[u[i]*i*(i-1) for i in range(2,len(u))]
ev=lambda c,x: sum((a*x**k for k,a in enumerate(c)),F(0))
res=-ev(d2,x0)-ev(f,x0)
print(f'Euler-Lagrange residual at x = {x0} is {res} for u = x - x^2 and f = 2')
