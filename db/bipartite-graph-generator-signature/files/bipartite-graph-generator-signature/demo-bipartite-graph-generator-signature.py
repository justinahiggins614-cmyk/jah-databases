from collections import deque
edges=[(0, 2), (0, 3), (0, 4), (1, 2), (1, 3), (1, 4)]
n=5
adj=[[] for _ in range(n)]
for u,w in edges:
    adj[u].append(w)
    adj[w].append(u)
color=[-1]*n
conflict=None
for start in range(n):
    if color[start]!=-1:
        continue
    color[start]=0
    q=deque([start])
    while q and conflict is None:
        u=q.popleft()
        for w in adj[u]:
            if color[w]==-1:
                color[w]=1-color[u]
                q.append(w)
            elif color[w]==color[u]:
                conflict=(u,w)
                break
    if conflict is not None:
        break
if conflict is None:
    p0=", ".join(chr(65+i) for i in range(n) if color[i]==0)
    p1=", ".join(chr(65+i) for i in range(n) if color[i]==1)
    print("bipartition = {" + p0 + "}, {" + p1 + "}")
else:
    print("not bipartite: edge " + chr(65+conflict[0]) + " to " + chr(65+conflict[1]) + " joins two vertices of the same colour")

