import math
a=0.0; b=1.0; n=4
f=lambda t: t*t
def trap(n):
    h=(b-a)/n
    return h*(0.5*f(a)+sum(f(a+i*h) for i in range(1,n))+0.5*f(b))
t1=trap(n); t2=trap(2*n)
R=(4*t2-t1)/3
ex=(b**3-a**3)/3
m4=0
bound=(b-a)**5/(180*(2*n)**4)*m4+1e-12*(1+abs(R))
err=abs(R-ex)
print(f"Richardson value = {R:.10f}")
print(f"exact integral = {ex:.10f}")
print(f"error bound = {bound:.3e}")
print(f"actual error = {err:.3e}")
