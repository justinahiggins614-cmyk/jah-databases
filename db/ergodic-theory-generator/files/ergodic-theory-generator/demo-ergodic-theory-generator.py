from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
w='0'; m=Fraction(1,2**len(w))
print(f"the cylinder set [{w}] in the fair Bernoulli shift has measure {fr(m)}")
