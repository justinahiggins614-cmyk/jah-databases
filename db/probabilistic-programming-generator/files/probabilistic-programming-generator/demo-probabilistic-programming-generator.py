from fractions import Fraction as F
probs=[[1, 2], [1, 3]]
v=F(1)
for pn,pd in probs: v*=F(pn,pd)
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
ps='['+', '.join(s(F(pn,pd)) for pn,pd in probs)+']'
print('trace probability = ' + s(v) + ' for the branch probabilities ' + ps)
