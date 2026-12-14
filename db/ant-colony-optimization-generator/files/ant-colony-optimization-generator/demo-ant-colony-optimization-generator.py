def lcg(s): return (1103515245*s+12345)%2**31
D=[[0, 2, 9, 10], [2, 0, 6, 4], [9, 6, 0, 8], [10, 4, 8, 0]]; tau=[[0.0, 1.0, 1.0, 1.0], [1.0, 0.0, 1.0, 1.0], [1.0, 1.0, 0.0, 1.0], [1.0, 1.0, 1.0, 0.0]]; seed=11
n=len(D); s=seed; tour=[0]; cur=0; unvisited=set(range(1,n))
while unvisited:
    cands=sorted(unvisited); tot=0.0; probs=[]
    for j in cands:
        p=tau[cur][j]*(1.0/D[cur][j]); probs.append(p); tot+=p
    s=lcg(s); u=(s/2**31)*tot; acc=0.0; nxt=cands[-1]
    for j,p in zip(cands,probs):
        acc+=p
        if u<=acc: nxt=j; break
    tour.append(nxt); unvisited.discard(nxt); cur=nxt
L=sum(D[tour[i]][tour[i+1]] for i in range(n-1))+D[tour[n-1]][tour[0]]
print(f'tour length = {L}')
