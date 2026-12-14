from fractions import Fraction as F
p=F(1,2); wAA=F(1,1); wAa=F(1,1); waa=F(1,2)
q=1-p; wbar=wAA*p*p+2*wAa*p*q+waa*q*q; v=p*(wAA*p+wAa*q)/wbar
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
print('allele frequency after selection = ' + s(v) + ' for p = ' + s(p) + ', w_AA = ' + s(wAA) + ', w_Aa = ' + s(wAa) + ' and w_aa = ' + s(waa))
