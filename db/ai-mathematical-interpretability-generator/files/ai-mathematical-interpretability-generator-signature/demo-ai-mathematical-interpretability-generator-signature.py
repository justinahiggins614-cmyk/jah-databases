from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
v0=Fraction('0'); v1=Fraction('1'); v2=Fraction('2'); v12=Fraction('4')
print("Shapley value of player 1 with empty value " + fr(v0) + ", single values " + fr(v1) + " and " + fr(v2) + ", and pair value " + fr(v12) + " is " + fr(((v1-v0)+(v12-v2))/2))
