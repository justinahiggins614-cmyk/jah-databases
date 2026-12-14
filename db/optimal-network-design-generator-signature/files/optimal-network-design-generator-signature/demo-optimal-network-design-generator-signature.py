edges=[[0, 1, 4], [0, 2, 3], [1, 2, 1], [1, 3, 2], [2, 3, 5]]; n=4
parent=list(range(n))
def find(x):
    while parent[x]!=x: parent[x]=parent[parent[x]]; x=parent[x]
    return x
chosen=[]; total=0
for u,v,w in sorted(edges,key=lambda e:(e[2],e[0],e[1])):
    ru,rv=find(u),find(v)
    if ru!=rv: parent[ru]=rv; chosen.append([u,v,w]); total+=w
print(f"minimum spanning tree of {edges} has weight {total} with edges {chosen}")
