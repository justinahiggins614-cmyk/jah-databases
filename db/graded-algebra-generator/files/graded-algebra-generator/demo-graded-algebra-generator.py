from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def mono(a,b):
    parts=[]
    if a>0: parts.append("x" if a==1 else f"x^{a}")
    if b>0: parts.append("y" if b==1 else f"y^{b}")
    return " ".join(parts) if parts else "1"
def polystr(poly):
    items=sorted(poly.items(), key=lambda kv: (-(kv[0][0]+kv[0][1]), kv[0]))
    parts=[]
    for (a,b),c in items:
        if c==0: continue
        m=mono(a,b)
        if c==1: s=m
        elif c==-1: s="-"+m
        else: s=fr(c)+" "+m
        parts.append(s)
    if not parts: return "0"
    out=parts[0]
    for s in parts[1:]:
        if s.startswith("-"): out+=" - "+s[1:]
        else: out+=" + "+s
    return out
a=3; b=0
print(f"degree of the monomial {mono(a,b)} in the graded algebra is {a+b}")
