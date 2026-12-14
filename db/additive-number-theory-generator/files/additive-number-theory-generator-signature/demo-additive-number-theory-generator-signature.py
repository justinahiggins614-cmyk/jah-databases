n=5
dp=[0]*(n+1); dp[0]=1
for k in range(1,n+1):
    for s in range(k,n+1): dp[s]+=dp[s-k]
print(f'partitions of {n} = {dp[n]}')
