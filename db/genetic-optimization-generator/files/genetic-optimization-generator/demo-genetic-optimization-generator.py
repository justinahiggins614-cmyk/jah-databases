L,pop,n,seed=6,4,3,11
def lcg(s): return (1103515245*s+12345)%2**31
def pc(x): return bin(x).count('1')
s=seed; inds=[]
for _ in range(pop):
    s=lcg(s); inds.append(int((s/2**31)*(2**L)))
for _ in range(n):
    inds.sort(key=lambda x:-pc(x))
    keep=inds[:max(1,pop//2)]; kids=[]
    while len(keep)+len(kids)<pop:
        s=lcg(s); a=keep[int((s/2**31)*len(keep))]
        s=lcg(s); b=keep[int((s/2**31)*len(keep))]
        s=lcg(s); pt=1+int((s/2**31)*(L-1))
        mask=(1<<pt)-1; child=(a & ~mask)|(b & mask)
        s=lcg(s); r=s/2**31
        if r<0.2:
            s=lcg(s); bit=int((s/2**31)*L); child^=(1<<bit)
        kids.append(child)
    inds=keep+kids
best=max(pc(x) for x in inds)
print(f'best fitness after {n} generations = {best}')
