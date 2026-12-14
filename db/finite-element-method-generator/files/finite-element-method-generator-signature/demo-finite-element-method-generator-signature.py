from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def thomas(a,b,c,d):
    n=len(d); cp=[Fraction(0)]*n; dp=[Fraction(0)]*n
    cp[0]=c[0]/b[0]; dp[0]=d[0]/b[0]
    for i in range(1,n):
        m=b[i]-a[i]*cp[i-1]
        cp[i]=c[i]/m if i<n-1 else Fraction(0)
        dp[i]=(d[i]-a[i]*dp[i-1])/m
    x=[Fraction(0)]*n; x[n-1]=dp[n-1]
    for i in range(n-2,-1,-1):
        x[i]=dp[i]-cp[i]*x[i+1]
    return x
def fem(n):
    h=Fraction(1,n); K=[[Fraction(0)]*(n+1) for _ in range(n+1)]; f=[Fraction(0)]*(n+1)
    for e in range(n):
        x0=Fraction(e,n); x1=Fraction(e+1,n)
        ke=(1+(x0+x1)/2)/h; fe=h/2
        K[e][e]+=ke; K[e][e+1]-=ke; K[e+1][e]-=ke; K[e+1][e+1]+=ke
        f[e]+=fe; f[e+1]+=fe
    a=[Fraction(0)]*n; b=[Fraction(0)]*n; c=[Fraction(0)]*n; d=[Fraction(0)]*n
    for i in range(n):
        node=i+1; b[i]=K[node][node]; d[i]=f[node]
        if i>0: a[i]=K[node][node-1]
        if i<n-1: c[i]=K[node][node+1]
    return thomas(a,b,c,d)[n-1]
u=fem(2); u2=fem(4); b=abs(u-u2)
print(f"variable-stiffness bar with 2 elements gives end displacement {fr(u)}, mesh-refinement bound {fr(b)}")
