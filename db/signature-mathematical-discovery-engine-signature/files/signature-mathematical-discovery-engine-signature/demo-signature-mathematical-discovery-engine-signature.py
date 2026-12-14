from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
def sl(v):
    return "[" + ", ".join(v) + "]"
def fnv1a(s):
    h=14695981039346656037
    for b in s.encode():
        h^=b
        h=(h*1099511628211)%(1<<64)
    return h
def poly(cs):
    terms=[]
    for n,c in enumerate(cs):
        if c==0: continue
        a=abs(c); neg=c<0
        if n==0: t=fr(a)
        elif n==1: t="x" if a==1 else fr(a)+"x"
        else: t="x^"+str(n) if a==1 else fr(a)+"x^"+str(n)
        terms.append((neg,t))
    if not terms: return "0"
    out=("-" if terms[0][0] else "")+terms[0][1]
    for neg,t in terms[1:]:
        out+=(" - " if neg else " + ")+t
    return out
def evpoly(cs,x):
    v=Fraction(0)
    for c in reversed(cs): v=v*x+c
    return v
def slugify(name):
    import re
    return re.sub(r"[^a-z0-9]+","-",name.lower()).strip("-") or "unnamed-operation"
def pat(seq):
    if all(v==seq[0] for v in seq): return ("constant", Fraction(seq[0]), Fraction(seq[0]))
    d1=[seq[i]-seq[i-1] for i in range(1,len(seq))]
    if all(v==d1[0] for v in d1): return ("arithmetic", Fraction(d1[0]), Fraction(seq[0]+d1[0]*len(seq)))
    if seq[0]!=0 and all(v!=0 for v in seq):
        rs=[Fraction(seq[i],seq[i-1]) for i in range(1,len(seq))]
        if all(v==rs[0] for v in rs): return ("geometric", rs[0], Fraction(seq[0])*rs[0]**len(seq))
    d2=[d1[i]-d1[i-1] for i in range(1,len(d1))]
    if len(d2)>=2 and all(v==d2[0] for v in d2):
        a=Fraction(d2[0],2); b=d1[0]-a; c=seq[0]; n=len(seq)
        return ("quadratic", Fraction(d2[0]), a*n*n+b*n+c)
    return ("none", Fraction(0), Fraction(0))
seq=[2, 5, 8, 11]
k, p, nx = pat(seq)
if k == "constant": print("pattern in " + str(seq) + " is constant with value " + fr(p) + " and next term " + fr(nx))
elif k == "arithmetic": print("pattern in " + str(seq) + " is arithmetic with difference " + fr(p) + " and next term " + fr(nx))
elif k == "geometric": print("pattern in " + str(seq) + " is geometric with ratio " + fr(p) + " and next term " + fr(nx))
elif k == "quadratic": print("pattern in " + str(seq) + " is quadratic with second difference " + fr(p) + " and next term " + fr(nx))
