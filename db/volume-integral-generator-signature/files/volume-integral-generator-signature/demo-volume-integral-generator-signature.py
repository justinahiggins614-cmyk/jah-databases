from fractions import Fraction
m,n,p,ax,bx,ay,by,az,bz=1,0,0,0,2,0,1,0,1
print(Fraction(bx**(m+1)-ax**(m+1), m+1) * Fraction(by**(n+1)-ay**(n+1), n+1) * Fraction(bz**(p+1)-az**(p+1), p+1))
