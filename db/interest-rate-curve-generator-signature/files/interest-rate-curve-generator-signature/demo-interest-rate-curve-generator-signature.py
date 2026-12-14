from fractions import Fraction as F
r=F(1,4); n=1
v=F(1)/(1+r)**n
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
print('discount factor = ' + s(v) + ' for a rate of ' + s(r) + ' over ' + str(n) + ' periods')
