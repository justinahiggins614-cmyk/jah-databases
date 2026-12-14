edges=[(0, 1), (0, 2), (1, 2)]
n=3
deg=2
adj=[[] for _ in range(n)]
for u,w in edges:
    adj[u].append(w)
    adj[w].append(u)
assert all(len(a)==deg for a in adj)
from fractions import Fraction
c=Fraction(1,n)
print("eigenvector centrality = " + (str(c.numerator) if c.denominator==1 else str(c.numerator)+"/"+str(c.denominator)) + " for every vertex; largest eigenvalue = " + str(deg))

