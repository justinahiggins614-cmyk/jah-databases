from fractions import Fraction
m,n,ax,bx,ay,by=2,1,0,2,0,1
print(Fraction(bx**(m+1)-ax**(m+1), m+1) * Fraction(by**(n+1)-ay**(n+1), n+1))
