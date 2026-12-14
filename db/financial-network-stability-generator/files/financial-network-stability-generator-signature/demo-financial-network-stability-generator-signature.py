from fractions import Fraction as F
N,E=4,6
v=F(2*E,N*(N-1))
s=str(v.numerator) if v.denominator==1 else str(v.numerator)+'/'+str(v.denominator)
print('network density = ' + s + ' for ' + str(N) + ' banks and ' + str(E) + ' links')
