from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
NAMES=["", "e1", "e2", "e3", "e12", "e13", "e23", "e123"]
def cmul(x, y):
    z=[Fraction(0)]*8
    for A in range(8):
        for B in range(8):
            if x[A]==0 or y[B]==0: continue
            n=0
            for i in range(3):
                for j in range(3):
                    if (A>>i)&1 and (B>>j)&1 and i>j: n+=1
            s=-1 if n%2 else 1
            z[A^B]+=s*x[A]*y[B]
    return z
def cstr(c):
    parts=[]
    for v,nm in zip(c,NAMES):
        if v!=0: parts.append((v<0, fr(abs(v))+(" "+nm if nm else "")))
    if not parts: return "0"
    out=("-" if parts[0][0] else "")+parts[0][1]
    for neg,s in parts[1:]: out+=(" - " if neg else " + ")+s
    return out
x=[Fraction(1, 1), Fraction(2, 1), Fraction(0, 1), Fraction(0, 1), Fraction(3, 1), Fraction(0, 1), Fraction(0, 1), Fraction(0, 1)]; y=[Fraction(2, 1), Fraction(0, 1), Fraction(1, 1), Fraction(0, 1), Fraction(0, 1), Fraction(0, 1), Fraction(0, 1), Fraction(0, 1)]
z=cmul(x,y)
print("the geometric product of (" + cstr(x) + ") and (" + cstr(y) + ") is (" + cstr(z) + ")")
