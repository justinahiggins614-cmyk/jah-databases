items=[5, 5, 4, 4, 3, 3, 3]; k=2
bins=[[] for _ in range(k)]; loads=[0]*k
for it in sorted(items, reverse=True):
    j=min(range(k), key=lambda x:(loads[x],x)); bins[j].append(it); loads[j]+=it
M=max(loads); LB=max(-(-sum(items)//k), max(items)); bound=M-LB
print(f"LPT partitions {items} into {k} subsets {bins} with makespan {M} and error bound {bound}")
