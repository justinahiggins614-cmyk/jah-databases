from fractions import Fraction
edges=[(0, 1), (1, 2), (2, 0)]
n=3
v=0
d=Fraction(1,2)
out=[[] for _ in range(n)]
for u,w in edges:
    if w not in out[u]:
        out[u].append(w)
P=[[Fraction(0) for _ in range(n)] for _ in range(n)]
for u in range(n):
    if out[u]:
        for w in out[u]:
            P[u][w]=Fraction(1,len(out[u]))
    else:
        for w in range(n):
            P[u][w]=Fraction(1,n)
A=[[ (Fraction(1) if i==j else Fraction(0)) - d*P[j][i] for j in range(n)] for i in range(n)]
b=[Fraction(1-d,n) for _ in range(n)]
M=[row[:]+[b[i]] for i,row in enumerate(A)]
for col in range(n):
    piv=next(r for r in range(col,n) if M[r][col]!=0)
    M[col],M[piv]=M[piv],M[col]
    pv=M[col][col]
    M[col]=[x/pv for x in M[col]]
    for r in range(n):
        if r!=col and M[r][col]!=0:
            f=M[r][col]
            M[r]=[a-f*c for a,c in zip(M[r],M[col])]
pr=[M[i][n] for i in range(n)]
c=pr[v]
print("PageRank of " + chr(65+v) + " = " + (str(c.numerator) if c.denominator==1 else str(c.numerator)+"/"+str(c.denominator)))

