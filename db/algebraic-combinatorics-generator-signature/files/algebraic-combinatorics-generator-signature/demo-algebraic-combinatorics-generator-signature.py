n,k=5,2
s=[[0]*(k+1) for _ in range(n+1)]; s[0][0]=1
for i in range(1,n+1):
    for j in range(1,min(i,k)+1): s[i][j]=j*s[i-1][j]+s[i-1][j-1]
print(f'Stirling number of the second kind S({n}, {k}) = {s[n][k]}')
