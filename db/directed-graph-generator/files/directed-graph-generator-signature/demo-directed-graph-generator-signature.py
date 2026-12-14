n=4; edges=[(0, 1), (1, 2), (2, 0), (0, 2), (3, 0)]; v=0
out=sum(1 for a,b in edges if a==v); inn=sum(1 for a,b in edges if b==v)
print(f'vertex {v}: out-degree {out}, in-degree {inn}, total edges {len(edges)}')
