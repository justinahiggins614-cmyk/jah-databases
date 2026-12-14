from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a1=3; b1=4; a2=1; b2=2
m1=Fraction(a1*a1+b1*b1,2); m2=Fraction(a2*a2+b2*b2,2)
def zs(a,b):
    return str(a) if b==0 else (('i' if b==1 else str(b)+'i') if a==0 else str(a)+' + '+str(b)+'i' if b>0 else str(a)+' - '+str(-b)+'i')
print("the moment map of (" + zs(a1,b1) + ", " + zs(a2,b2) + ") is (" + fr(m1) + ", " + fr(m2) + ")")
