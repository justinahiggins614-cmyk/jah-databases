edges=[(0, 1), (1, 2), (2, 3), (3, 4), (4, 0)]
n=5
adj=[[] for _ in range(n)]
for u,w in edges:
    adj[u].append(w)
    adj[w].append(u)
path=[0]
used=[False]*n
used[0]=True
def dfs():
    if len(path)==n:
        return path[-1] in adj[0]
    for v in adj[path[-1]]:
        if not used[v]:
            used[v]=True
            path.append(v)
            if dfs():
                return True
            path.pop()
            used[v]=False
    return False
if dfs():
    print("Hamiltonian cycle = " + " ".join(chr(65+v) for v in path+[0]))
else:
    print("no Hamiltonian cycle: exhaustive search finds none")

