import itertools
cost=[[9, 2, 7], [6, 4, 3], [5, 8, 1]]
best=None; bestp=None
for p in itertools.permutations(range(len(cost))):
    v=sum(cost[i][p[i]] for i in range(len(cost)))
    if best is None or v<best: best=v; bestp=p
print(f"assignment: {', '.join(f'{i+1}->{bestp[i]+1}' for i in range(len(cost)))}; cost {best}")
