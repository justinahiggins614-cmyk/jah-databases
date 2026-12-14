from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def haar(x):
    x=[Fraction(v) for v in x]
    cur=x; details=[]
    while len(cur)>1:
        avgs=[]; diffs=[]
        for i in range(0,len(cur),2):
            avgs.append((cur[i]+cur[i+1])/2)
            diffs.append((cur[i]-cur[i+1])/2)
        details.append(diffs); cur=avgs
    out=[cur[0]]
    for d in reversed(details): out.extend(d)
    return out
def fl(vals):
    return "[" + ", ".join(fr(v) for v in vals) + "]"
x=[1, 3]
C=haar(x)
print(f"Haar wavelet transform of {x} is {fl(C)}")
