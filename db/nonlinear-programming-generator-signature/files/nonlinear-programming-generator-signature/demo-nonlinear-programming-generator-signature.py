from fractions import Fraction as F
a,b,p,q,r=6,5,3,3,1
lam=F(2*(p*a+q*b-r),p*p+q*q); x=F(a)-lam*p/2; y=F(b)-lam*q/2; val=(x-a)**2+(y-b)**2
print(f'x = {float(x):.4f}, y = {float(y):.4f}, lambda = {float(lam):.4f}, minimum value = {float(val):.4f}')
