from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def euler(T0,a,b,h,N):
    T=Fraction(T0)
    for _ in range(N):
        T=T+Fraction(h)*(Fraction(a)-Fraction(b)*T)
    return T
T=euler(280,'144','1/2','1/2',4); T2=euler(280,'144','1/2','1/4',8); b=abs(T-T2)
print(f"linear relaxation from 280 toward 288 reaches {fr(T)} after 4 steps, step-refinement bound {fr(b)}")
