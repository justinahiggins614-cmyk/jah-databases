from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
data=[[0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1], [0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1]]
def gini(labels):
    n=len(labels)
    if n==0: return Fraction(0)
    c0=labels.count(0); c1=n-c0
    return 1-Fraction(c0*c0+c1*c1,n*n)
best=None; bestsplit=None
for f in (0,1):
    for v in (0,1):
        left=[r for r in data if r[f]==v]; right=[r for r in data if r[f]!=v]
        if not left or not right: continue
        g=Fraction(len(left),len(data))*gini([r[2] for r in left])+Fraction(len(right),len(data))*gini([r[2] for r in right])
        if best is None or g<best: best=g; bestsplit=(f,v)
f,v=bestsplit
print(f"best Gini split of dataset {data} is feature {f} equal to {v} with impurity {fr(best)}")
