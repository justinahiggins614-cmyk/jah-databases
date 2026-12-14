import itertools
ge=[[0, 1], [1, 2]]; he=[[0, 2], [2, 1]]; n=3
hs=set()
for u,v in he: hs.add((u,v)); hs.add((v,u))
found=False
for p in itertools.permutations(range(n)):
    if len(ge)==len(he) and all((p[u],p[v]) in hs for u,v in ge): found=True; break
print('isomorphic: yes' if found else 'isomorphic: no')
