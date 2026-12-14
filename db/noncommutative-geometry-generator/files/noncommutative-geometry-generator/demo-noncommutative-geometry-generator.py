A=[[1, 2], [3, 4]]; B=[[5, 6], [7, 8]]
def mm(X,Y): return [[sum(X[i][a]*Y[a][j] for a in range(2)) for j in range(2)] for i in range(2)]
C=[[mm(A,B)[i][j]-mm(B,A)[i][j] for j in range(2)] for i in range(2)]
print(f"commutator of A={A} and B={B} has [0][1] entry {C[0][1]} and trace {C[0][0]+C[1][1]}")
