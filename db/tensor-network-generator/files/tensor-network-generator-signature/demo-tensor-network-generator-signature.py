A=[[1, 2], [3, 4]]; B=[[5, 6], [7, 8]]
C=[[sum(A[i][a]*B[a][j] for a in range(2)) for j in range(2)] for i in range(2)]
print(f"contracting A={A} with B={B} gives C={C} with trace {C[0][0]+C[1][1]}")
