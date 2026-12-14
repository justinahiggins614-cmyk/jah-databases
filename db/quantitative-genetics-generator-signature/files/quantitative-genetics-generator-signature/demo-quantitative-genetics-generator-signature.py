from fractions import Fraction as F
h2=F(1,2); S=10; v=h2*S
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
print('response to selection = ' + s(v) + ' for heritability ' + s(h2) + ' and selection differential ' + str(S))
