import math
xs=[0.0, 1.0, 2.0]; ys=[0.0, 1.0, 4.0]; x=0.5
def lag(xs,ys,x):
    tot=0.0
    for i in range(len(xs)):
        term=ys[i]
        for j in range(len(xs)):
            if j!=i: term*=(x-xs[j])/(xs[i]-xs[j])
        tot+=term
    return tot
val=lag(xs,ys,x)
true=x*x
bound=1e-12*(1+max(abs(v) for v in ys))
err=abs(val-true)
print(f"Lagrange value = {val:.10f}")
print(f"true value = {true:.10f}")
print(f"error bound = {bound:.3e}")
print(f"actual error = {err:.3e}")
