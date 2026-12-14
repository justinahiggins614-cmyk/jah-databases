edges=[['A', 'X', 2], ['B', 'X', 3], ['X', 'Y', 1], ['C', 'Y', 4], ['D', 'Y', 5]]
a,b='A','C'
adj={}
for x,y,w in edges:
    adj.setdefault(x,[]).append((y,w)); adj.setdefault(y,[]).append((x,w))
dist={a:0}; done=set()
while True:
    cand=[(d,n) for n,d in dist.items() if n not in done]
    d0,n0=min(cand)
    if n0==b: break
    done.add(n0)
    for nb,w in adj.get(n0,[]):
        nd=d0+w
        if nb not in dist or nd<dist[nb]: dist[nb]=nd
v=d0
es='['+', '.join('['+x+', '+y+', '+str(w)+']' for x,y,w in edges)+']'
print('patristic distance between ' + a + ' and ' + b + ' = ' + str(v) + ' in the tree with edges ' + es)
