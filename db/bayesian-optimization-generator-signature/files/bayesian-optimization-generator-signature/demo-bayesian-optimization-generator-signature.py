import math
obs=[(0.0, 1.0), (1.0, 0.0)]; l=1.0; noise=0.01; q=0.5
def kf(x,xp): return 1.0/(1.0+((x-xp)/l)**2)
n=len(obs)
K=[[kf(obs[i][0],obs[j][0])+(noise if i==j else 0.0) for j in range(n)] for i in range(n)]
M=[row[:]+[1.0 if i==j else 0.0 for j in range(n)] for i,row in enumerate(K)]
for c in range(n):
    piv=M[c][c]; M[c]=[v/piv for v in M[c]]
    for r in range(n):
        if r!=c:
            fac=M[r][c]; M[r]=[M[r][j]-fac*M[c][j] for j in range(2*n)]
Kinv=[row[n:] for row in M]
ks=[kf(q,obs[i][0]) for i in range(n)]; yv=[obs[i][1] for i in range(n)]
mu=sum(ks[i]*sum(Kinv[i][j]*yv[j] for j in range(n)) for i in range(n))
print(f'posterior mean at {q} ≈ {mu:.10f}')
