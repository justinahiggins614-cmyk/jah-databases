from fractions import Fraction as F
comps=[[1, 2], [1, 2]]
v=F(1)
for pn,pd in comps: v*=F(pn,pd)
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
cs='['+', '.join(s(F(pn,pd)) for pn,pd in comps)+']'
print('series reliability = ' + s(v) + ' for components ' + cs)
