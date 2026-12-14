from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a=Fraction('1')
fn='cos'
arg='t' if a==1 else ('t/2' if a==Fraction(1,2) else fr(a)+'t')
res='sin('+arg+')' if fn=='cos' else '-cos('+arg+')'
print(f"Hilbert transform of {fn}({arg}) is {res}")
