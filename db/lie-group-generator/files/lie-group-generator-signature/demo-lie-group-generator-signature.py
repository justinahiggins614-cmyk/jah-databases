Rx=[[1, 0, 0], [0, 0, -1], [0, 1, 0]]
Ry=[[0, 0, 1], [0, 1, 0], [-1, 0, 0]]
P=Rx
P=[[sum(P[i][k]*Ry[k][j] for k in range(3)) for j in range(3)] for i in range(3)]
print(P)
