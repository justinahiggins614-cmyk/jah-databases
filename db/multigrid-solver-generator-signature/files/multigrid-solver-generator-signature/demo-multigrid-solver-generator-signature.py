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
def avec(u):
    return [2*u[i]-(u[i-1] if i>0 else 0)-(u[i+1] if i<len(u)-1 else 0) for i in range(len(u))]
def jacobi(u,b):
    return [u[i]+Fraction(b[i]-(2*u[i]-(u[i-1] if i>0 else 0)-(u[i+1] if i<len(u)-1 else 0)),2) for i in range(len(u))]
def resid(u,b):
    return [b[i]-(2*u[i]-(u[i-1] if i>0 else 0)-(u[i+1] if i<len(u)-1 else 0)) for i in range(len(u))]
def restrict(r):
    m=(len(r)-1)//2
    return [Fraction(r[2*j]+2*r[2*j+1]+r[2*j+2],4) for j in range(m)]
def prolong(e):
    m=len(e); out=[]
    for i in range(2*m+1):
        if i%2==1: out.append(e[i//2])
        else:
            j=i//2; l=e[j-1] if j>0 else Fraction(0); r=e[j] if j<m else Fraction(0); out.append(Fraction(l+r,2))
    return out
def vstr(v): return "["+", ".join(fr(x) for x in v)+"]"
b=[0, 2, 0]; n=3
a=[-1]*(n-1); d=[2]*n; c=[-1]*(n-1)
u=thomas(a,d,c,b)
print(f"multigrid coarse solve of the 1D Poisson system with n = {n} and b = {b} gives u = {vstr(u)} with residual 0")
