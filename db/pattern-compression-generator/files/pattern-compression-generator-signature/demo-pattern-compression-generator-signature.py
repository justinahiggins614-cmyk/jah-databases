from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
def ef(es):
    return "[" + ", ".join("[" + str(r) + ", " + str(c) + ", " + fr(v) + "]" for r, c, v in es) + "]"
seq=[1, 1, 2, 2, 2, 3]
runs=[]
for x in seq:
    if runs and runs[-1][0]==x: runs[-1][1]+=1
    else: runs.append([x,1])
print("run-length encoding of " + str(seq) + " is " + ", ".join(str(v)+"x"+str(c) for v,c in runs))
