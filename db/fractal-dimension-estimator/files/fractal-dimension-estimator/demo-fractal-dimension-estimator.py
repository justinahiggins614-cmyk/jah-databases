from fractions import Fraction
N=4; s=2
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def dim(N,s):
    for m in range(2,max(N,s)+1):
        a=0; v=N
        while v%m==0: v//=m; a+=1
        if v!=1: continue
        b=0; w=s
        while w%m==0: w//=m; b+=1
        if w!=1: continue
        return fr(Fraction(a,b))
    return f"log {N} / log {s}"
print(f"the self-similar set with {N} copies scaled by {fr(Fraction(1,s))} has dimension {dim(N,s)}")
