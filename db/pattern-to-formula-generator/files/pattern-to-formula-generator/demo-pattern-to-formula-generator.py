from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
def ef(es):
    return "[" + ", ".join("[" + str(r) + ", " + str(c) + ", " + fr(v) + "]" for r, c, v in es) + "]"
seq=[3, 7, 11, 15]; d=Fraction(seq[1]-seq[0]); c=Fraction(seq[0])-d
def fl2(dd, cc):
    t = 'n' if dd==1 else ('-n' if dd==-1 else (str(dd)+'n' if dd!=0 else ''))
    if dd==0: return fr(cc)
    if cc==0: return t
    return t + (' + ' + fr(cc) if cc>0 else ' - ' + fr(-cc))
print("formula for " + str(seq) + " is a(n) = " + fl2(d, c))
