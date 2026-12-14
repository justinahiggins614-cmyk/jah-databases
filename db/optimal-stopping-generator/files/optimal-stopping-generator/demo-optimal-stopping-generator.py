from fractions import Fraction as F
S,K=100,100; u=F(11,10); d=F(9,10); r=F(1,20)
q=(1+r-d)/(u-d); ex=max(F(0),K-S); up=max(F(0),K-S*u); down=max(F(0),K-S*d)
cont=(q*up+(1-q)*down)/(1+r); v=max(ex,cont)
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
print('American put value = ' + s(v) + ' for S = ' + str(S) + ' and K = ' + str(K) + ' with u = ' + s(u) + ', d = ' + s(d) + ' and r = ' + s(r))
