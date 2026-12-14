from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
pairs=[[1, 3], [2, 5], [3, 7], [4, 9]]
(x1,y1),(x2,y2)=pairs[0],pairs[1]
m=Fraction(y2-y1,x2-x1); b=Fraction(y1)-m*x1
rel='y = '+fr(m)+' x'+(' + '+fr(b) if b>0 else (' - '+fr(-b) if b<0 else ''))
print(f"the pairs {pairs} follow the relationship {rel}")
