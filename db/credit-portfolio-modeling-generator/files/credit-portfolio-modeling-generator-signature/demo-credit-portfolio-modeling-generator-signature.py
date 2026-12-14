from fractions import Fraction as F
pd=F(1,10); lgd=F(1,2); ead=100
v=pd*lgd*ead
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
print('expected loss = ' + s(v) + ' for a default probability of ' + s(pd) + ', a loss given default of ' + s(lgd) + ' and an exposure of ' + str(ead))
