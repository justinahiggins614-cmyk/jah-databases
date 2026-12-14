from fractions import Fraction as F
a,n=3,12
v=F(a,n)
s=str(v.numerator) if v.denominator==1 else str(v.numerator)+'/'+str(v.denominator)
print('acceptance rate = ' + s + ' for ' + str(a) + ' accepted out of ' + str(n) + ' proposed')
