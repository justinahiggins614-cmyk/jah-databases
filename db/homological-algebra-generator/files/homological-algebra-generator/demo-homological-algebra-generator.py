A = [[2]]
B = [[0]]
AB = [[sum(A[i][k]*B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))]
print('d squared =', AB)
