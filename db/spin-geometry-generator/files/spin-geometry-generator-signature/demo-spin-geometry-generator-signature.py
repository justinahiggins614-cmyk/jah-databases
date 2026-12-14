from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def cmul(x, y):
    return [x[0]*y[0]+x[1]*y[1]+x[2]*y[2]-x[3]*y[3],
            x[0]*y[1]+x[1]*y[0]+x[2]*y[3]-x[3]*y[2],
            x[0]*y[2]+x[2]*y[0]+x[3]*y[1]-x[1]*y[3],
            x[0]*y[3]+x[3]*y[0]+x[1]*y[2]-x[2]*y[1]]
def cstr(c):
    names=["", " e1", " e2", " e12"]
    parts=[]
    for v,nm in zip(c,names):
        if v!=0: parts.append((v<0, fr(abs(v))+nm))
    if not parts: return "0"
    out=("-" if parts[0][0] else "")+parts[0][1]
    for neg,s in parts[1:]: out+=(" - " if neg else " + ")+s
    return out
x=[Fraction(1, 1), Fraction(2, 1), Fraction(0, 1), Fraction(3, 1)]; y=[Fraction(2, 1), Fraction(0, 1), Fraction(1, 1), Fraction(0, 1)]
z=cmul(x,y)
print("the Clifford product of (" + cstr(x) + ") and (" + cstr(y) + ") is (" + cstr(z) + ")")
