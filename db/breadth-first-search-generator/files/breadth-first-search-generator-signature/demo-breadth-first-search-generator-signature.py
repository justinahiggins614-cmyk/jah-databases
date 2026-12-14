n=5
edges=[[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]]
adj=[[] for _ in range(n)]
for u,v in edges:
    adj[u].append(v); adj[v].append(u)
for lst in adj: lst.sort()
s=0
seen=[s]; order=[s]
for u in order:
    for w in adj[u]:
        if w not in seen:
            seen.append(w); order.append(w)
print('breadth-first order from 0 = '+', '.join(map(str,order)))
