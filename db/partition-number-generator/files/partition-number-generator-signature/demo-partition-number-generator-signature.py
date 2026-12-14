n=5
p=[0]*(n+1); p[0]=1
for m in range(1,n+1):
    t=0; k=1
    while True:
        g1=k*(3*k-1)//2; g2=k*(3*k+1)//2
        if g1>m and g2>m: break
        s=1 if k%2==1 else -1
        if g1<=m: t+=s*p[m-g1]
        if g2<=m: t+=s*p[m-g2]
        k+=1
    p[m]=t
print(f'p({n}) = {p[n]}')
