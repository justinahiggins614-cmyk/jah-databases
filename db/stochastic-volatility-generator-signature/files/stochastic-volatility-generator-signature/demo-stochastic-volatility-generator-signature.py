from fractions import Fraction as F
om=F(1,4); al=F(1,2); eps=2; be=F(1,4); prev=1
v=om+al*eps*eps+be*prev
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
print('GARCH variance = ' + s(v) + ' for omega ' + s(om) + ', alpha ' + s(al) + ', shock ' + str(eps) + ', beta ' + s(be) + ' and previous variance ' + str(prev))
