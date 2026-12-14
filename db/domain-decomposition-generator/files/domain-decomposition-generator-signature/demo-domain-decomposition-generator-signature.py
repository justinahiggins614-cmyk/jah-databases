from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def thomas(a,b,c,d):
    a=[Fraction(x) for x in a]; b=[Fraction(x) for x in b]; c=[Fraction(x) for x in c]; d=[Fraction(x) for x in d]
    n=len(b); cp=[Fraction(0)]*n; dp=[Fraction(0)]*n
    cp[0]=c[0]/b[0]; dp[0]=d[0]/b[0]
    for i in range(1,n):
        m=b[i]-a[i-1]*cp[i-1]
        cp[i]=c[i]/m if i<n-1 else Fraction(0)
        dp[i]=(d[i]-a[i-1]*dp[i-1])/m
    x=[Fraction(0)]*n; x[n-1]=dp[n-1]
    for i in range(n-2,-1,-1): x[i]=dp[i]-cp[i]*x[i+1]
    return x
def vstr(v): return "["+", ".join(fr(x) for x in v)+"]"
L=0; R=0; k=4
rhs=[Fraction(2)]*k; rhs[0]+=L; rhs[-1]+=R
a=[Fraction(-1)]*(k-1); d=[Fraction(2)]*k; c=[Fraction(-1)]*(k-1)
u=thomas(a,d,c,rhs)
print(f"subdomain solve on nodes 1 to 4 with boundary values {L} and {R} and b = 2 gives u = {vstr(u)}")
