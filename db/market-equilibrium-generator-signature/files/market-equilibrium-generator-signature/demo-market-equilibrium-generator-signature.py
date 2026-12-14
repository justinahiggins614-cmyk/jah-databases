from fractions import Fraction as F
a,b,c,d=100,2,10,3
v=F(a-c,b+d)
s=str(v.numerator) if v.denominator==1 else str(v.numerator)+'/'+str(v.denominator)
print('equilibrium price = ' + s + ' for demand ' + str(a) + ' - ' + str(b) + 'P and supply ' + str(c) + ' + ' + str(d) + 'P')
