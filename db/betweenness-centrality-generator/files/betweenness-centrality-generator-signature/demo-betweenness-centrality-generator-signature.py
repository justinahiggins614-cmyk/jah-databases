from collections import deque
from fractions import Fraction
edges=[(0, 1), (1, 2), (2, 3)]
n=4
v=1
adj=[[] for _ in range(n)]
for u,w in edges:
    adj[u].append(w)
    adj[w].append(u)
cb=[Fraction(0) for _ in range(n)]
for s in range(n):
    stack=[]
    pred=[[] for _ in range(n)]
    sigma=[0]*n
    sigma[s]=1
    dist=[-1]*n
    dist[s]=0
    q=deque([s])
    while q:
        u=q.popleft()
        stack.append(u)
        for w in adj[u]:
            if dist[w]<0:
                dist[w]=dist[u]+1
                q.append(w)
            if dist[w]==dist[u]+1:
                sigma[w]+=sigma[u]
                pred[w].append(u)
    delta=[Fraction(0) for _ in range(n)]
    while stack:
        w=stack.pop()
        for p in pred[w]:
            delta[p]+=Fraction(sigma[p],sigma[w])*(1+delta[w])
        if w!=s:
            cb[w]+=delta[w]
cb=[x/2 for x in cb]
c=cb[v]
print("betweenness centrality of " + chr(65+v) + " = " + (str(c.numerator) if c.denominator==1 else str(c.numerator)+"/"+str(c.denominator)))

