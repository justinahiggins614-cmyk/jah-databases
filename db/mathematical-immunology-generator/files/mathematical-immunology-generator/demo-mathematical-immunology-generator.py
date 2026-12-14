from fractions import Fraction as F
b,g=F(3,10),F(1,5)
r0=b/g
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
print('R0 = ' + s(r0) + ' for beta = ' + s(b) + ' and gamma = ' + s(g))
