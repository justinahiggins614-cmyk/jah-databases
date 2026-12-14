n=4
edges=[[0, 1, 2], [0, 2, 5], [1, 2, 1], [1, 3, 4], [2, 3, 1]]
s=0
INF=10**9
dist=[INF]*n; prev=[None]*n; done=[False]*n
dist[s]=0
for _ in range(n):
    u=min((d,i) for i,d in enumerate(dist) if not done[i])[1]
    if dist[u]==INF: break
    done[u]=True
    for a,b,w in edges:
        v=b if a==u else a if b==u else None
        if v is not None and dist[u]+w<dist[v]:
            dist[v]=dist[u]+w; prev[v]=u
print(f'shortest distance from 0 to 3 = {dist[3]}')
