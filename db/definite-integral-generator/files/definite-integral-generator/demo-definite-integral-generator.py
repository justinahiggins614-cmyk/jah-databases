from fractions import Fraction
coeffs=[3, 2, 1]; a,b=0,2
v=sum(Fraction(c,i+1)*(b**(i+1)-a**(i+1)) for i,c in enumerate(coeffs))
print(v)
