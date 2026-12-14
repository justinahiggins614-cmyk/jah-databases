X=[[1, 0], [0, -1]]; Y=[[0, 1], [0, 0]]
def mm(A,B): return [[sum(A[i][a]*B[a][j] for a in range(2)) for j in range(2)] for i in range(2)]
C=[[mm(X,Y)[i][j]-mm(Y,X)[i][j] for j in range(2)] for i in range(2)]
print(f"bracket [H, E] in sl(2) is {C}, which is 2 E")
