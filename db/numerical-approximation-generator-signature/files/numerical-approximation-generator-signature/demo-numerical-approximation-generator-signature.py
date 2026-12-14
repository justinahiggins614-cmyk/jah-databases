import math
a=0.0; b=1.0; n=10
f=lambda t: t*t
h=(b-a)/n
s=f(a)+f(b)+sum((4 if i%2==1 else 2)*f(a+i*h) for i in range(1,n))
S=s*h/3
ex=(b**3-a**3)/3
m4=0
bound=(b-a)**5/(180*n**4)*m4+1e-12*(1+abs(S))
err=abs(S-ex)
print(f"Simpson estimate = {S:.10f}")
print(f"exact integral = {ex:.10f}")
print(f"error bound = {bound:.3e}")
print(f"actual error = {err:.3e}")
