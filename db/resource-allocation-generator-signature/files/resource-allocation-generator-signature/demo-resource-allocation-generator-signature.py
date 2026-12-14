items=[(2, 3), (3, 4), (4, 5), (5, 8)]; cap=8
best=-1; bestmask=0
for mask in range(1<<len(items)):
    w=sum(items[i][0] for i in range(len(items)) if mask>>i & 1)
    v=sum(items[i][1] for i in range(len(items)) if mask>>i & 1)
    if w<=cap and v>best: best=v; bestmask=mask
chosen=[i+1 for i in range(len(items)) if bestmask>>i & 1]
print(f"optimal value {best}, items {', '.join(str(i) for i in chosen)}")
