m = [[2, 0], [0, 2]]
v = (1, 3)
r = tuple(sum(m[i][j]*v[j] for j in range(len(v))) for i in range(len(m)))
print(f"The matrix {m} sends {v} to {r}.")
