import math
def cf(alpha, n):
    terms=[]; x=alpha
    for _ in range(n):
        a=math.floor(x); terms.append(a)
        f=x-a
        if f==0: break
        x=1/f
    return terms
def conv(terms, k):
    h0,h1=0,1; k0,k1=1,0
    for a in terms[:k+1]:
        h0,h1=h1,a*h1+h0; k0,k1=k1,a*k1+k0
    return h1,k1
terms=cf(math.pi, 12)
p,q=conv(terms,1); _,qn=conv(terms,2)
err=abs(math.pi-p/q); bound=1/(q*qn)
print(f'{p}/{q} approximates pi with error {err:.10f} and bound {bound:.10f}')
