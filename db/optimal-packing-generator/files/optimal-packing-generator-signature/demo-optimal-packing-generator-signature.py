items=[4, 8, 1, 4, 2, 1]; C=10
total=sum(items); lo=(total+C-1)//C; n=len(items); found=None
for k in range(lo,n+1):
    for c in range(k**n):
        a=[(c//k**(n-1-j))%k for j in range(n)]
        sums=[0]*k; bins=[[] for _ in range(k)]
        for j,v in enumerate(a): sums[v]+=items[j]; bins[v].append(items[j])
        if all(s<=C for s in sums): found=(k,[b for b in bins if b]); break
    if found: break
k,bins=found
print(f"packing {items} into bins of capacity {C} needs {k} bins: {bins}")
