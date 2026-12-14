from fractions import Fraction as F
v1,v2,v12=F(1,2),F(1,4),F(1,4)
v=v1/(v1+v2+v12)
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
print('first-order Sobol index S_1 = ' + s(v) + ' for V_1 = ' + s(v1) + ', V_2 = ' + s(v2) + ' and V_12 = ' + s(v12))
