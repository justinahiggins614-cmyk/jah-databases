from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
A=(0, 0); B=(4, 0); C=(0, 4); D=(1, 1)
def row(P):
    x,y=P; return [Fraction(x),Fraction(y),Fraction(x*x+y*y),Fraction(1)]
m=[row(A),row(B),row(C),row(D)]
det=Fraction(1)
for col in range(4):
    pivs=[r for r in range(col,4) if m[r][col]!=0]
    if not pivs: det=Fraction(0); break
    piv=pivs[0]
    if piv!=col: m[col],m[piv]=m[piv],m[col]; det=-det
    det*=m[col][col]
    for r in range(col+1,4):
        f=m[r][col]/m[col][col]
        for cc in range(col,4): m[r][cc]-=f*m[col][cc]
rel='lies inside' if det>0 else ('lies on' if det==0 else 'lies outside')
print(f"point {D} {rel} the circumcircle of the triangle {A}, {B}, {C}: the incircle determinant is {fr(det)}")
