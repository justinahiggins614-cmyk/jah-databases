from fractions import Fraction as F
a,b,c=F(1,2),F(1,3),F(1,4)
v=a*b*c
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
print('P(A, B, C) = ' + s(v) + ' for P(A) = ' + s(a) + ', P(B|A) = ' + s(b) + ' and P(C|B) = ' + s(c))
