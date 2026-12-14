from fractions import Fraction as F
c,s,h=2,5,3; demands=[8, 12]; probs=[[1, 2], [1, 2]]
def cost(x):
    tot=F(c*x)
    for dem,(pn,pd) in zip(demands,probs):
        tot+=F(pn,pd)*(s*max(0,dem-x)+h*max(0,x-dem))
    return tot
bx=min(range(0,max(demands)+1),key=cost); bc=cost(bx)
def f(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
ps='['+', '.join(f(F(pn,pd)) for pn,pd in probs)+']'
print('optimal first-stage order = ' + str(bx) + ' with expected cost ' + f(bc) + ' for unit cost ' + str(c) + ', shortage cost ' + str(s) + ', holding cost ' + str(h) + ' and demands ' + str(demands) + ' with probabilities ' + ps)
