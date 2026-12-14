from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
SETS=[(), (1,), (2,), (1,2)]
NAMES=["1","e1","e2","e1^e2"]
PARITY=[0,1,1,0]
def wedge_basis(i,j):
    A=set(SETS[i]); B=set(SETS[j])
    if A&B: return (None, 0)
    inv=sum(1 for a in A for b in B if a>b)
    s=-1 if inv%2 else 1
    U=tuple(sorted(A|B))
    return (SETS.index(U), s)
def wedge(X,Y):
    out={}
    for i,ci in X.items():
        for j,cj in Y.items():
            k,s=wedge_basis(i,j)
            if k is None: continue
            out[k]=out.get(k,Fraction(0))+s*ci*cj
    return {k:v for k,v in out.items() if v!=0}
def elemstr(X):
    if not X: return "0"
    parts=[]
    for i in sorted(X):
        c=X[i]
        if c==1: parts.append(NAMES[i])
        elif c==-1: parts.append("-"+NAMES[i])
        else: parts.append(fr(c)+" "+NAMES[i])
    out=parts[0]
    for s in parts[1:]:
        if s.startswith("-"): out+=" - "+s[1:]
        else: out+=" + "+s
    return out
def parity(X):
    return PARITY[next(iter(sorted(X)))] if X else 0
def comm(X,Y):
    p=parity(X)*parity(Y)
    s=-1 if p%2 else 1
    A=wedge(X,Y); B=wedge(Y,X)
    out=dict(A)
    for k,v in B.items(): out[k]=out.get(k,Fraction(0))-s*v
    return {k:v for k,v in out.items() if v!=0}
def jacobi(X,Y,Z):
    def sc(a,b,c):
        p=parity(a)*parity(c)
        t=comm(a,comm(b,c))
        return {k:((-1 if p%2 else 1)*v) for k,v in t.items()}
    out={}
    for (a,b,c) in ((X,Y,Z),(Y,Z,X),(Z,X,Y)):
        t=sc(a,b,c)
        for k,v in t.items(): out[k]=out.get(k,Fraction(0))+v
    return {k:v for k,v in out.items() if v!=0}
i=1; j=2
k,s=wedge_basis(i,j)
print(f"parity check: |{NAMES[i]}| = {PARITY[i]}, |{NAMES[j]}| = {PARITY[j]}, and |{NAMES[i]} ^ {NAMES[j]}| = {PARITY[k]}")
