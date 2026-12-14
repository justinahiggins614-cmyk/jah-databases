n=4
edges=[(0,1), (1,2), (2,3)]
order=[0, 1, 2, 3]
adj={i:set() for i in range(n)}
for a,b in edges: adj[a].add(b); adj[b].add(a)
col={}
for v in order:
    used={col[u] for u in adj[v] if u in col}
    c=1
    while c in used: c+=1
    col[v]=c
k=max(col.values())
d=max(len(adj[i]) for i in range(n))
best=0
for mask in range(1,1<<n):
    vs=[i for i in range(n) if mask>>i & 1]
    if all(b in adj[x] for j,x in enumerate(vs) for b in vs[j+1:]):
        if len(vs)>best: best=len(vs)
print(f'greedy coloring uses {k} colors; chromatic number is between {best} and {d+1}; error bound = {d+1-best}')
