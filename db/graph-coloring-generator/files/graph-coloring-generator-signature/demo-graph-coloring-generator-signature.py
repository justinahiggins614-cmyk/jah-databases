n=4; edges=[(0, 1), (1, 2), (2, 3), (3, 0)]
adj={i:set() for i in range(n)}
for u,v in edges: adj[u].add(v); adj[v].add(u)
color={}
for v in range(n):
    used={color[u] for u in adj[v] if u in color}; c=1
    while c in used: c+=1
    color[v]=c
print(f'colors used {max(color.values())}, coloring ' + ', '.join(str(color[v]) for v in range(n)))
