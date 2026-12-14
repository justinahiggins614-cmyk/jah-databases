m=[[0, 5, 9, 12], [5, 0, 7, 10], [9, 7, 0, 4], [12, 10, 4, 0]]
n=4; visited=[0]; cur=0; length=0
while len(visited)<n:
    nxt=min((v for v in range(n) if v not in visited), key=lambda v:(m[cur][v],v))
    length+=m[cur][nxt]; visited.append(nxt); cur=nxt
length+=m[cur][0]; tour=visited+[0]
edges=sorted((m[i][j],i,j) for i in range(n) for j in range(i+1,n))
parent=list(range(n))
def find(x):
    while parent[x]!=x: parent[x]=parent[parent[x]]; x=parent[x]
    return x
mst=0
for w,i,j in edges:
    ri,rj=find(i),find(j)
    if ri!=rj: parent[ri]=rj; mst+=w
print(f"tour: {' -> '.join(str(v) for v in tour)}, length {length}, lower bound {mst}, gap {length-mst}")
print(f"error bound = {length-mst}")
