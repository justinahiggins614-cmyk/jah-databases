from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
preds=[1, 1, 0, 1, 0]
print("ensemble vote share for class 1 in " + str(preds) + " is " + fr(Fraction(sum(preds), len(preds))))
