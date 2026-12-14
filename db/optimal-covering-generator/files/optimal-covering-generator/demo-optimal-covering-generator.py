U=[1, 2, 3, 4, 5]; sets=[[1, 2], [2, 3], [3, 4], [4, 5], [1, 5], [2, 4]]
m=len(sets); best=None; bestchosen=None
for mask in range(1,1<<m):
    chosen=[sets[j] for j in range(m) if mask>>j & 1]
    covered=set()
    for s in chosen: covered.update(s)
    if set(U)<=covered and (best is None or len(chosen)<best): best=len(chosen); bestchosen=chosen
print(f"minimum set cover of {U} uses {best} sets: {bestchosen}")
