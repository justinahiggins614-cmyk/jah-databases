A=[[1, 2], [3, -1]]; b=[8, 3]
from fractions import Fraction
n=len(A)
M=[[Fraction(A[i][j]) for j in range(n)]+[Fraction(b[i])] for i in range(n)]
for col in range(n):
    piv=next(r for r in range(col,n) if M[r][col]!=0)
    M[col],M[piv]=M[piv],M[col]
    for r in range(n):
        if r!=col and M[r][col]!=0:
            f=M[r][col]/M[col][col]
            for c in range(col,n+1): M[r][c]-=f*M[col][c]
sol=[M[i][n]/M[i][i] for i in range(n)]
print('solution = ' + ', '.join(f"{'xyz'[i]} = {sol[i]}" for i in range(n)))
print("error bound = 0")
