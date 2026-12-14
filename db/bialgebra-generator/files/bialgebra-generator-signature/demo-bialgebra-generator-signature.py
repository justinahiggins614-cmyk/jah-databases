from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def elemstr(a,b):
    parts=[]
    if a!=0: parts.append("1" if a==1 else fr(a))
    if b!=0:
        if b==1: parts.append("g")
        elif b==-1: parts.append("-g")
        else: parts.append(fr(b)+" g")
    if not parts: return "0"
    out=parts[0]
    for s in parts[1:]:
        if s.startswith("-"): out+=" - "+s[1:]
        else: out+=" + "+s
    return out
def mstr(M): return "["+", ".join("["+", ".join(fr(x) for x in row)+"]" for row in M)+"]"
def dstr(x):
    if isinstance(x, list): return "["+", ".join(dstr(v) for v in x)+"]"
    return fr(x)
def coprod(a,b): return [[a,Fraction(0)],[Fraction(0),b]]
def tmul(M,N):
    P=[[Fraction(0) for _ in range(2)] for _ in range(2)]
    for i in range(2):
        for j in range(2):
            for k in range(2):
                for l in range(2):
                    P[i^k][j^l]+=M[i][j]*N[k][l]
    return P
def gmul(A,B):
    a0,a1=A; b0,b1=B
    return (a0*b0+a1*b1, a0*b1+a1*b0)
A=(Fraction('0'),Fraction('1')); B=(Fraction('0'),Fraction('1'))
P=gmul(A,B); D1=coprod(P[0],P[1]); D2=tmul(coprod(A[0],A[1]),coprod(B[0],B[1]))
assert D1==D2
print(f"bialgebra compatibility for {elemstr(A[0],A[1])} and {elemstr(B[0],B[1])}: Delta of the product is {mstr(D1)} and the product of the coproducts is {mstr(D2)}")
