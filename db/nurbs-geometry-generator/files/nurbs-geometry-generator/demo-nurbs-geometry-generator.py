from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def cox(i,p,t,U):
    if p==0:
        return Fraction(1) if U[i]<=t<U[i+1] else Fraction(0)
    d1=U[i+p]-U[i]; d2=U[i+p+1]-U[i+1]
    v=Fraction(0)
    if d1!=0: v+=(t-U[i])/d1*cox(i,p-1,t,U)
    if d2!=0: v+=(U[i+p+1]-t)/d2*cox(i+1,p-1,t,U)
    return v
U=[0,0,0,1,2,3,3,3]
W=[1,2,1,3,1]
t=Fraction('1/2')
N=[cox(j,2,t,U) for j in range(5)]
den=sum(W[j]*N[j] for j in range(5))
print(f"NURBS rational basis 1 at t={fr(t)} with weights [1, 2, 1, 3, 1] is {fr(W[1]*N[1]/den)}")
