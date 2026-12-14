from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
v1=Fraction('4'); v2=Fraction('9'); c=Fraction('1')
w1=(v2-c)/(v1+v2-2*c); w2=1-w1
var=w1*w1*v1+2*w1*w2*c+w2*w2*v2
print(f"minimum variance portfolio with variances ({fr(v1)}, {fr(v2)}) and covariance {fr(c)} has weights ({fr(w1)}, {fr(w2)}) and variance {fr(var)}")
