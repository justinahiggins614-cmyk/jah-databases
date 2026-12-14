import itertools
n=3; edges=[]
es=set()
for u,v in edges: es.add((u,v)); es.add((v,u))
c=0
for p in itertools.permutations(range(n)):
    if all((p[u],p[v]) in es for u,v in edges): c+=1
print(f'automorphism count = {c}')
