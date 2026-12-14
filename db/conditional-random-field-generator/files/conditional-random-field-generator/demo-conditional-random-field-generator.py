from fractions import Fraction as F
w=[2, 3, 5]; y=2
z=sum(w)
v=F(w[y],z)
s=str(v.numerator) if v.denominator==1 else str(v.numerator)+'/'+str(v.denominator)
print('P(y = ' + str(y) + ' | x) = ' + s + ' for the weights ' + str(w))
