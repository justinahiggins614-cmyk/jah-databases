from collections import deque
from itertools import combinations
edges=[(0, 1), (1, 2), (2, 3), (3, 4)]
n=5
E=len(edges)
adj=[[] for _ in range(n)]
for u,w in edges:
    adj[u].append(w)
    adj[w].append(u)
girth=None
for s in range(n):
    dist=[-1]*n
    parent=[-1]*n
    dist[s]=0
    q=deque([s])
    while q:
        u=q.popleft()
        for w in adj[u]:
            if dist[w]==-1:
                dist[w]=dist[u]+1
                parent[w]=u
                q.append(w)
            elif parent[u]!=w and parent[w]!=u and w!=u:
                cyc=dist[u]+dist[w]+1
                if girth is None or cyc<girth:
                    girth=cyc
verdict=None
if girth is not None and E*(girth-2)>girth*(n-2):
    from fractions import Fraction
    b=Fraction(girth*(n-2),girth-2)
    bs=str(b.numerator) if b.denominator==1 else str(b.numerator)+"/"+str(b.denominator)
    verdict="planar: no, "+str(E)+" edges exceed the bound "+bs+" for "+str(n)+" vertices of girth "+str(girth)
if verdict is None:
    eset=set((min(u,w),max(u,w)) for u,w in edges)
    for combo in combinations(range(n),5):
        if all((a,b) in eset for a,b in combinations(combo,2)):
            verdict="planar: no, contains K5 as a subgraph"
            break
if verdict is None:
    eset=set((min(u,w),max(u,w)) for u,w in edges)
    for left in combinations(range(n),3):
        rest=[x for x in range(n) if x not in left]
        for right in combinations(rest,3):
            if all((min(a,b),max(a,b)) in eset for a in left for b in right):
                verdict="planar: no, contains K3,3 as a subgraph"
                break
        if verdict is not None:
            break
if verdict is None:
    verdict="planar: yes, faces = "+str(2-n+E)
print(verdict)

