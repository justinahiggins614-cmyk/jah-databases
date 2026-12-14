from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
RULES={"EH":[("HE",Fraction(1)),("E",Fraction(-2))],"EF":[("FE",Fraction(1)),("H",Fraction(1))],"HF":[("FH",Fraction(1)),("F",Fraction(-2))]}
def rewrite(word):
    terms={word: Fraction(1)}
    def bad(w):
        for i in range(len(w)-1):
            if w[i:i+2] in RULES: return i
        return -1
    changed=True
    while changed:
        changed=False; new={}
        for w,c in terms.items():
            i=bad(w)
            if i<0: new[w]=new.get(w,Fraction(0))+c; continue
            changed=True; pair=w[i:i+2]
            for rep,rc in RULES[pair]:
                nw=w[:i]+rep+w[i+2:]; new[nw]=new.get(nw,Fraction(0))+c*rc
        terms={w:c for w,c in new.items() if c!=0}
    return terms
def pbwstr(terms):
    items=sorted(terms.items(), key=lambda kv: (-len(kv[0]), kv[0]))
    parts=[]
    for w,c in items:
        mono=" ".join(w) if w else "1"
        if c==1: s=mono
        elif c==-1: s="-"+mono
        else: s=fr(c)+" "+mono
        parts.append(s)
    if not parts: return "0"
    out=parts[0]
    for s in parts[1:]:
        if s.startswith("-"): out+=" - "+s[1:]
        else: out+=" + "+s
    return out
w="EF"
print(f"rewriting {w} into PBW order gives {pbwstr(rewrite(w))}")
