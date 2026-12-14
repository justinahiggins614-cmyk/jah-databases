import itertools
from fractions import Fraction
def knapsack_opt(items, cap):
    best=0
    for r in range(len(items)+1):
        for combo in itertools.combinations(range(len(items)), r):
            w=sum(items[i][1] for i in combo); v=sum(items[i][0] for i in combo)
            if w<=cap and v>best: best=v
    return best
def lp_bound(items, cap):
    val=Fraction(0); left=cap
    for v,w in sorted(items, key=lambda iv: Fraction(iv[0],iv[1]), reverse=True):
        if left<=0: break
        take=min(w,left)
        val+=Fraction(v*take,w); left-=take
    return val
def assign_opt(mat):
    best=None
    for perm in itertools.permutations(range(3)):
        c=sum(mat[i][perm[i]] for i in range(3))
        if best is None or c<best: best=c
    return best
def assign_perm(mat):
    best=None; best_perm=None
    for perm in itertools.permutations(range(3)):
        c=sum(mat[i][perm[i]] for i in range(3))
        if best is None or c<best: best=c; best_perm=perm
    return best_perm
def tsp_opt(d):
    n=len(d); best=None
    for perm in itertools.permutations(range(1,n)):
        tour=[0]+list(perm)
        c=sum(d[tour[i]][tour[(i+1)%n]] for i in range(n))
        if best is None or c<best: best=c
    return best
def mst(d):
    n=len(d)
    edges=sorted((d[i][j],i,j) for i in range(n) for j in range(i+1,n))
    parent=list(range(n))
    def find(x):
        while parent[x]!=x:
            parent[x]=parent[parent[x]]; x=parent[x]
        return x
    total=0
    for w,i,j in edges:
        ri,rj=find(i),find(j)
        if ri!=rj:
            parent[ri]=rj; total+=w
    return total
from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def H(n):
    return sum((Fraction(1,i) for i in range(1,n+1)), Fraction(0))
print(f"knapsack with capacity 50 has optimal value {knapsack_opt([(60, 10), (100, 20), (120, 30)],50)}, with LP upper bound {fr(lp_bound([(60, 10), (100, 20), (120, 30)],50))}")
