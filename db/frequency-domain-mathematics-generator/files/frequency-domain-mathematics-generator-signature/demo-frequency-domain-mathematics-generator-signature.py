from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
h=[2, 1]; w='pi'
v=sum(((-1)**n)*h[n] for n in range(len(h))) if w=='pi' else sum(h)
ph='0' if v>=0 else 'pi'
print(f"frequency response of {h} at {w} is magnitude {abs(v)}, phase {ph}")
