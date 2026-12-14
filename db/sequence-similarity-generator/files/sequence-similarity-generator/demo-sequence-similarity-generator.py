A=[1, 2, 3]; B=[1, 3, 2]
m,n=len(A),len(B)
dp=[[0]*(n+1) for _ in range(m+1)]
for i in range(m+1): dp[i][0]=i
for j in range(n+1): dp[0][j]=j
for i in range(1,m+1):
    for j in range(1,n+1):
        dp[i][j]=min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1]+(0 if A[i-1]==B[j-1] else 1))
print(f"The edit distance between {A} and {B} is {dp[m][n]}")
