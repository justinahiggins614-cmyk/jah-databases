def fib(n):
    a,b=0,1
    for _ in range(n): a,b=b,a+b
    return a
def edit(a,b):
    m,n=len(a),len(b)
    dp=[[0]*(n+1) for _ in range(m+1)]
    for i in range(m+1): dp[i][0]=i
    for j in range(n+1): dp[0][j]=j
    for i in range(1,m+1):
        for j in range(1,n+1):
            dp[i][j]=dp[i-1][j-1] if a[i-1]==b[j-1] else 1+min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1])
    return dp[m][n]
def lcs(a,b):
    m,n=len(a),len(b)
    dp=[[0]*(n+1) for _ in range(m+1)]
    for i in range(1,m+1):
        for j in range(1,n+1):
            dp[i][j]=dp[i-1][j-1]+1 if a[i-1]==b[j-1] else max(dp[i-1][j],dp[i][j-1])
    return dp[m][n]
def coinways(amount):
    coins=[1,5,10,25]
    dp=[0]*(amount+1); dp[0]=1
    for c in coins:
        for s in range(c,amount+1): dp[s]+=dp[s-c]
    return dp[amount]
print(f"F_10 = {fib(10)} by dynamic programming")
