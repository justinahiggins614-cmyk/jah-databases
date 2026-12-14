items=list(((6, 5), (6, 5), (10, 6)))
cap=10
order=sorted(items, key=lambda it: it[0]/it[1], reverse=True)
greedy=0; rem=cap
for v,s in order:
    if s<=rem: greedy+=v; rem-=s
best=0
for mask in range(8):
    v=sum(items[i][0] for i in range(3) if mask>>i & 1)
    s=sum(items[i][1] for i in range(3) if mask>>i & 1)
    if s<=cap and v>best: best=v
print(f'greedy mechanism welfare {greedy} with optimal welfare {best} gives error bound {best-greedy} for capacity {cap}')
