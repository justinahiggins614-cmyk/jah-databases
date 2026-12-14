n=4
edges=[[0, 1, 1], [0, 2, 4], [1, 2, 2], [1, 3, 5], [2, 3, 3]]
parent=list(range(n))
def find(x):
    while parent[x]!=x:
        parent[x]=parent[parent[x]]; x=parent[x]
    return x
total=0; chosen=[]
for u,v,w in sorted(edges, key=lambda e:(e[2],e[0],e[1])):
    ru,rv=find(u),find(v)
    if ru!=rv:
        parent[ru]=rv; total+=w; chosen.append((u,v))
chosen.sort()
print(f'minimum spanning tree weight = {total}')
