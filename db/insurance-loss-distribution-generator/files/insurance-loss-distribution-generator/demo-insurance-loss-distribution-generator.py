from fractions import Fraction as F
vals=[0, 100]
probs=[[1, 2], [1, 2]]
v=sum(F(x)*F(pn,pd) for x,(pn,pd) in zip(vals,probs))
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
ps='['+', '.join(s(F(pn,pd)) for pn,pd in probs)+']'
print('expected claim = ' + s(v) + ' for the claim values ' + str(vals) + ' with probabilities ' + ps)
