from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
cands=['0', '1/4', '1/2', '3/4', '1']; k=3
from itertools import combinations
best=None; bestset=None
for idx in combinations(range(len(cands)),k):
    pts=[Fraction(c) for c in [cands[i] for i in idx]]
    s1=sum(pts); s2=sum(p*p for p in pts); d=len(pts)*s2-s1*s1
    if best is None or d>best: best=d; bestset=pts
cs=', '.join(fr(Fraction(x)) for x in cands)
bs=', '.join(fr(c) for c in bestset)
print(f"D-optimal choice of {k} from [{cs}] is [{bs}] with determinant {fr(best)}")
