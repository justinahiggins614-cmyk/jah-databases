n,k=5,2
dp=[0]*(k+1); dp[0]=1
for i in range(1,n+1):
    ndp=[0]*(k+1)
    for j in range(1,min(i,k)+1): ndp[j]=j*dp[j]+dp[j-1]
    dp=ndp
print(f'S({n}, {k}) = {dp[k]}')
