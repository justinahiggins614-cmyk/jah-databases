n=4; edges=[(0, 1), (1, 2), (2, 3), (3, 0)]; v=0
d=sum(1 for a,b in edges if a==v or b==v)
complete=len(edges)==n*(n-1)//2
print(f'vertex {v}: degree {d}, total edges {len(edges)}, complete: {str(complete).lower()}')
