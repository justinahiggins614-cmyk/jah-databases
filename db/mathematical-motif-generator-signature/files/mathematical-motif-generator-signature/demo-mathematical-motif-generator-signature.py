seq=[1, 2, 3, 1, 2, 4, 1, 2]; k=2
counts={}; first={}
for i in range(len(seq)-k+1):
    m=tuple(seq[i:i+k])
    counts[m]=counts.get(m,0)+1
    first.setdefault(m,i)
best=max(counts, key=lambda m: (counts[m], -first[m]))
print(f"the motif {list(best)} occurs {counts[best]} times in {seq}")
