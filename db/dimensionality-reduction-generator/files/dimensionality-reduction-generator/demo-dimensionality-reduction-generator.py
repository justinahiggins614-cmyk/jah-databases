from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
data=[Fraction('1'), Fraction('2'), Fraction('3')]; m=sum(data)/len(data)
print("variance of data " + vs(data) + " is " + fr(sum((x-m)**2 for x in data)/len(data)))
