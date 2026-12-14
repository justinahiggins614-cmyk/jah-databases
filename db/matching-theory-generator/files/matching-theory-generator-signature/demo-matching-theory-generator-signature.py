L=3; R=3; edges=[(0, 0), (0, 1), (1, 1), (1, 2), (2, 2)]
adj={i:[] for i in range(L)}
for l,r in edges: adj[l].append(r)
matchR={}
def try_k(u,seen):
    for v in adj[u]:
        if v in seen: continue
        seen.add(v)
        if v not in matchR or try_k(matchR[v],seen): matchR[v]=u; return True
    return False
for u in range(L): try_k(u,set())
m=sorted((l,r) for r,l in matchR.items())
print(f'maximum matching size {len(m)}, matching ' + ', '.join(f'({l}, {r})' for l,r in m))
