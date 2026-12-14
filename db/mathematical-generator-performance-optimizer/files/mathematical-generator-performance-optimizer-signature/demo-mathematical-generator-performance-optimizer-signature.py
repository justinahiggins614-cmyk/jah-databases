from fractions import Fraction as F
old,new=10,4; v=F(old,new)
s=str(v.numerator) if v.denominator==1 else str(v.numerator)+'/'+str(v.denominator)
print('the speedup is ' + s + ': a run of ' + str(old) + ' seconds optimized to ' + str(new) + ' seconds runs ' + s + ' times as fast')
