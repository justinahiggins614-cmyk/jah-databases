from fractions import Fraction as F
l1,l2=10,40; eps=F(1,4)
nom=F(l1+l2,2); move=min(eps,F(1,2)); v=nom+move*(l2-l1)
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
print('worst-case expected loss = ' + s(v) + ' for losses [' + str(l1) + ', ' + str(l2) + '] and Wasserstein radius ' + s(eps))
