from fractions import Fraction as F
T=10
v=F(1,T)
s=str(v.numerator) if v.denominator==1 else str(v.numerator)+'/'+str(v.denominator)
print('annual exceedance probability for return period ' + str(T) + ' years = ' + s)
