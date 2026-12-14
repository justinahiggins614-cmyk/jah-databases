from fractions import Fraction as F
seed=1; n=1
state=(48271*seed)%2147483647
v0=F((state%7)-3,2); x0=F(1); dt=F(1,4); dt2=F(1,8)
def run(x,v,h,steps):
    for _ in range(steps):
        a=-x
        xn=x+v*h+a*h*h/2
        an=-xn
        v=v+(a+an)*h/2
        x=xn
    return x,v
x,v=run(x0,v0,dt,n)
xr,vr=run(x0,v0,dt2,2*n)
b=abs(x-xr)
def s(q): return str(q.numerator) if q.denominator==1 else str(q.numerator)+'/'+str(q.denominator)
print('position x = ' + s(x) + ' after ' + str(n) + ' velocity-Verlet ' + ('step' if n==1 else 'steps') + ' of dt = 1/4 from x0 = 1 and v0 = ' + s(v0) + ' (seed ' + str(seed) + '); step-refinement bound ' + s(b))
