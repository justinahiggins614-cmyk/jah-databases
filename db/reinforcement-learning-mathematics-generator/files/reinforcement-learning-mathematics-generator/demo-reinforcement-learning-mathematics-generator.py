from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
R=Fraction('5'); g=Fraction('1/2'); nxt=[Fraction('4'), Fraction('6')]
print("Bellman value with reward " + fr(R) + ", gamma " + fr(g) + " and next values " + vs(nxt) + " is " + fr(R+g*max(nxt)))
