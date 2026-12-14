import heapq
n=4; edges=[(0, 1, 4), (0, 2, 1), (2, 1, 2), (1, 3, 1), (2, 3, 5)]; s=0; t=3
adj={i:[] for i in range(n)}
for u,v,w in edges: adj[u].append((v,w))
dist={i:float('inf') for i in range(n)}; dist[s]=0; prev={}; done=set()
while len(done)<n:
    u=min((dd,i) for i,dd in dist.items() if i not in done)[1]
    done.add(u)
    for v,w in adj[u]:
        if dist[u]+w<dist[v]: dist[v]=dist[u]+w; prev[v]=u
path=[t]
while path[-1]!=s: path.append(prev[path[-1]])
path.reverse()
print(f'shortest distance {dist[t]}, path ' + ' -> '.join(str(v) for v in path))
