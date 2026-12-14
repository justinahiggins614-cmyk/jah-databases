from fractions import Fraction
joint=[Fraction(a,b) for a,b in [(1, 4), (1, 4), (1, 4), (1, 4)]]; xs=[0, 0, 1, 1]; ys=[0, 1, 0, 1]
def log2int(q):
    k=0
    while (1<<k)<q: k+=1
    assert (1<<k)==q
    return k
def ent(ps): return sum(p*log2int(p.denominator//p.numerator) for p in ps)
def marg(labs):
    agg={}
    for p,l in zip(joint,labs): agg[l]=agg.get(l,Fraction(0))+p
    return [agg[k] for k in sorted(agg)]
mi=ent(marg(xs))+ent(marg(ys))-ent(joint)
print(f'mutual information = {mi} bits')
