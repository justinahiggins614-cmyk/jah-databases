from collections import deque
a,b,x0,target,ms=1,1,0,3,6
seen={x0:(None,None)}; q=deque([x0]); found=None
while q:
    x=q.popleft()
    if x==target:
        controls=[]; s=x
        while seen[s][0] is not None:
            controls.append(seen[s][1]); s=seen[s][0]
        found=list(reversed(controls)); break
    depth=0; s=x
    while seen[s][0] is not None: depth+=1; s=seen[s][0]
    if depth>=ms: continue
    for u in (-1,0,1):
        nx=a*x+b*u
        if nx not in seen and abs(nx)<=200: seen[nx]=(x,u); q.append(nx)
print(f"minimum steps {len(found)}; controls: {', '.join(str(u) for u in found)}")
