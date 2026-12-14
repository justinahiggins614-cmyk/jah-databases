import itertools
A=[[0, 1, 0], [1, 0, 1], [0, 1, 0]]; B=[[0, 0, 1], [0, 0, 1], [1, 1, 0]]
n=len(A); found=None
for p in itertools.permutations(range(n)):
    if all(B[p[i]][p[j]]==A[i][j] for i in range(n) for j in range(n)):
        found=list(p); break
if found is not None:
    print("the graphs " + str(A) + " and " + str(B) + " are isomorphic by the mapping " + str(list(range(n))) + " to " + str(found))
else:
    da=sorted((sum(r) for r in A), reverse=True); db=sorted((sum(r) for r in B), reverse=True)
    print("the graphs " + str(A) + " and " + str(B) + " are not isomorphic: their degree sequences " + str(da) + " and " + str(db) + " differ")
