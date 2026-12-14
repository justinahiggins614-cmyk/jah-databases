rows=['....', '.#..', '....', '....']; start=(0, 0); goal=(3, 3)
from collections import deque
R=len(rows); C=len(rows[0])
q=deque([start]); par={start:None}; dist={start:0}
while q:
    r,c=q.popleft()
    if (r,c)==goal: break
    for dr,dc in [(-1,0),(0,1),(1,0),(0,-1)]:
        nr,nc=r+dr,c+dc
        if 0<=nr<R and 0<=nc<C and rows[nr][nc]!='#' and (nr,nc) not in par:
            par[(nr,nc)]=(r,c); dist[(nr,nc)]=dist[(r,c)]+1; q.append((nr,nc))
path=[]; x=goal
while x is not None: path.append(x); x=par.get(x)
path.reverse()
print(f"shortest grid path from {start} to {goal} on {rows} has length {dist[goal]} via {path}")
