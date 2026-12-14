from collections import deque
edges=[(0, 1, 5), (1, 2, 3), (2, 3, 4)]
n=4
s=0
t=3
cap=[[0]*n for _ in range(n)]
for u,v,c in edges:
    cap[u][v]+=c
flow=0
while True:
    parent=[-1]*n
    parent[s]=s
    q=deque([s])
    while q:
        u=q.popleft()
        for v in range(n):
            if parent[v]==-1 and cap[u][v]>0:
                parent[v]=u
                q.append(v)
    if parent[t]==-1:
        break
    aug=1000000000
    v=t
    while v!=s:
        aug=min(aug,cap[parent[v]][v])
        v=parent[v]
    v=t
    while v!=s:
        cap[parent[v]][v]-=aug
        cap[v][parent[v]]+=aug
        v=parent[v]
    flow+=aug
seen=[False]*n
seen[s]=True
q=deque([s])
while q:
    u=q.popleft()
    for v in range(n):
        if not seen[v] and cap[u][v]>0:
            seen[v]=True
            q.append(v)
side=", ".join(chr(65+i) for i in range(n) if seen[i])
print("minimum cut = " + str(flow) + ", cut side = {" + side + "}")

