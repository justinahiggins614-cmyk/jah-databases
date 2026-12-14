from fractions import Fraction as F
m=3; sig=F(1,2)
approx=2*abs(m)*sig; bound=sig*sig
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
print('sigma_y is approximately ' + s(approx) + ' for y = x^2 at x = ' + str(m) + ' +/- ' + s(sig) + ', with error bound ' + s(bound))
