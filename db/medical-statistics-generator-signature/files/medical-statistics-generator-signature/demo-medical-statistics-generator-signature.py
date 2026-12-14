from fractions import Fraction as F
tp,fn=90,10
v=F(tp,tp+fn)
t=str(v.numerator) if v.denominator==1 else str(v.numerator)+'/'+str(v.denominator)
print('sensitivity = ' + t + ' for TP = ' + str(tp) + ' and FN = ' + str(fn))
