A=[[1, 2], [3, 4]]; B=[[5, 6], [7, 8]]
def mm(X,Y): return [[sum(X[i][a]*Y[a][j] for a in range(2)) for j in range(2)] for i in range(2)]
C=mm(A,B)
print(f"product of A = {A} and B = {B} in the matrix algebra is {C}")
