from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
x0=0; a=3; h=Fraction(1,4); N=4
def gd(x0,a,h,N):
    x=Fraction(x0)
    for _ in range(N): x=x-h*2*(x-Fraction(a))
    return x
xN=gd(x0,a,h,N); xR=gd(x0,a,h/2,2*N); bound=abs(xN-xR)
print(f"gradient descent on (x - {a})^2 from {x0} with step {fr(h)} for {N} steps reaches {fr(xN)}, step-refinement bound {fr(bound)}")
