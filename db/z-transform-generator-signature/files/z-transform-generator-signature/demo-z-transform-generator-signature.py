from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a=Fraction('1')
base='1' if a==1 else ('(-1)' if a==-1 else ('(1/2)' if a==Fraction(1,2) else fr(a)))
den='z-1' if a==1 else ('z+1' if a==-1 else 'z-'+fr(a))
print(f"Z-transform of {base}^n u[n] is z/({den})")
