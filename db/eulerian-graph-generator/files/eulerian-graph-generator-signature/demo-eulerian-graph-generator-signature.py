edges=[(0, 1), (1, 2), (2, 0)]
n=3
adj=[[] for _ in range(n)]
for u,w in edges:
    adj[u].append(w)
    adj[w].append(u)
for a in adj:
    a.sort()
deg=[len(a) for a in adj]
odd=[i for i in range(n) if deg[i]%2==1]
seen=set([0])
stack=[0]
while stack:
    u=stack.pop()
    for w in adj[u]:
        if w not in seen:
            seen.add(w)
            stack.append(w)
connected=len(seen)==n
def trail_from(start):
    used=[[False]*n for _ in range(n)]
    st=[start]
    circ=[]
    while st:
        u=st[-1]
        nxt=None
        for w in adj[u]:
            if not used[min(u,w)][max(u,w)]:
                nxt=w
                break
        if nxt is None:
            circ.append(st.pop())
        else:
            used[min(u,nxt)][max(u,nxt)]=True
            st.append(nxt)
    circ.reverse()
    return circ
if not connected:
    print("no Eulerian trail: the graph is not connected")
elif len(odd)==0:
    c=trail_from(0)
    print("Eulerian circuit = " + " ".join(chr(65+v) for v in c))
elif len(odd)==2:
    c=trail_from(odd[0])
    print("Eulerian trail = " + " ".join(chr(65+v) for v in c))
else:
    print("no Eulerian trail: " + str(len(odd)) + " vertices have odd degree")

