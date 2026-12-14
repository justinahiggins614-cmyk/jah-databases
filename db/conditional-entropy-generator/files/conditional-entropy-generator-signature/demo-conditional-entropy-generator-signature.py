from fractions import Fraction
joint=[Fraction(a,b) for a,b in [(1, 4), (1, 4), (1, 4), (1, 4)]]; ys=[0, 0, 1, 1]
def log2int(q):
    k=0
    while (1<<k)<q: k+=1
    assert (1<<k)==q
    return k
def ent(ps): return sum(p*log2int(p.denominator//p.numerator) for p in ps)
agg={}
for p,y in zip(joint,ys): agg[y]=agg.get(y,Fraction(0))+p
hy=ent([agg[k] for k in sorted(agg)])
h=ent(joint)-hy
print(f'conditional entropy = {h} bits')
