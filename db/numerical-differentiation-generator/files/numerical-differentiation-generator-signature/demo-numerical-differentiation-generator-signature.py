import math
x=3.0; h=0.0001
f=lambda t: t*t
cd=(f(x+h)-f(x-h))/(2*h)
ex=2*x
m3=0
bound=h*h/6*m3+2e-12*(abs(f(x+h))+abs(f(x-h)))
err=abs(cd-ex)
print(f"central difference = {cd:.10f}")
print(f"exact derivative = {ex:.10f}")
print(f"error bound = {bound:.3e}")
print(f"actual error = {err:.3e}")
