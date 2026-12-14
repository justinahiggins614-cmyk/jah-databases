items=[3, 1, 4, 2, 2]
best=None; bestA=None; bestB=None
for mask in range(1<<len(items)):
    A=[items[j] for j in range(len(items)) if mask>>j & 1]
    B=[items[j] for j in range(len(items)) if not (mask>>j & 1)]
    d=abs(sum(A)-sum(B))
    if best is None or d<best: best=d; bestA=A; bestB=B
print(f"partition of {items} into {bestA} and {bestB} has difference {best}")
