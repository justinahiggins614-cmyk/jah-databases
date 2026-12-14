from fractions import Fraction as F
S,K=100,100; u=F(11,10); d=F(9,10); r=F(1,20); opt='call'
q=(1+r-d)/(u-d); Su=S*u; Sd=S*d
Vu=max(F(0),Su-K) if opt=='call' else max(F(0),K-Su)
Vd=max(F(0),Sd-K) if opt=='call' else max(F(0),K-Sd)
v=(q*Vu+(1-q)*Vd)/(1+r)
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
print('one-period binomial ' + opt + ' value = ' + s(v) + ' for S = ' + str(S) + ', K = ' + str(K) + ', u = ' + s(u) + ', d = ' + s(d) + ' and r = ' + s(r))
