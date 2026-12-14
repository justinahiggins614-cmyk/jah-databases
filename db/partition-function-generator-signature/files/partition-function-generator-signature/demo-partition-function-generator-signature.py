def partitions(n):
    dp=[0]*(n+1); dp[0]=1
    for k in range(1, n+1):
        for s in range(k, n+1):
            dp[s]+=dp[s-k]
    return dp[n]
def distinct(n):
    dp=[0]*(n+1); dp[0]=1
    for k in range(1, n+1):
        for s in range(n, k-1, -1):
            dp[s]+=dp[s-k]
    return dp[n]
def oddparts(n):
    dp=[0]*(n+1); dp[0]=1
    for k in range(1, n+1, 2):
        for s in range(k, n+1):
            dp[s]+=dp[s-k]
    return dp[n]
def atmost(n, k):
    dp=[[0]*(k+1) for _ in range(n+1)]
    for j in range(k+1): dp[0][j]=1
    for s in range(1, n+1):
        for j in range(1, k+1):
            dp[s][j]=dp[s][j-1]+(dp[s-j][j] if s>=j else 0)
    return dp[n][k]
print(f'p(5) = {partitions(5)}')
