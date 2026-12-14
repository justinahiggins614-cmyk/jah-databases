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
t=Fraction('1/2')
print(f"B-spline basis 1 of degree 2 at t={fr(t)} is {fr(cox(1,2,t,U))}")
