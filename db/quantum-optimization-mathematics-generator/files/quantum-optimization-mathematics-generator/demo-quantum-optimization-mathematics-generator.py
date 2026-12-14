from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def C(ar,ai=0,br=0,bi=0):
    return (Fraction(ar),Fraction(ai),Fraction(br),Fraction(bi))
def cadd(a,b): return tuple(x+y for x,y in zip(a,b))
def csub(a,b): return tuple(x-y for x,y in zip(a,b))
def cneg(a): return tuple(-x for x in a)
def cconj(a): return (a[0],-a[1],a[2],-a[3])
def _gm(x,y): return (x[0]*y[0]-x[1]*y[1], x[0]*y[1]+x[1]*y[0])
def _ga(x,y): return (x[0]+y[0], x[1]+y[1])
def cmul(a,b):
    al,be=(a[0],a[1]),(a[2],a[3]); ga,de=(b[0],b[1]),(b[2],b[3])
    m=_gm(be,de); r1=_ga(_gm(al,ga),(2*m[0],2*m[1])); r2=_ga(_gm(al,de),_gm(be,ga))
    return (r1[0],r1[1],r2[0],r2[1])
def cdiv2(a): return (a[2],a[3],a[0]/2,a[1]/2)
def cmul2(a): return (2*a[2],2*a[3],a[0],a[1])
def cscale(a,f):
    f=Fraction(f); return tuple(x*f for x in a)
def cabs2(a):
    al=a[0]*a[0]+a[1]*a[1]; be=a[2]*a[2]+a[3]*a[3]; cr=a[0]*a[2]+a[1]*a[3]
    assert cr==0, "irrational modulus"
    return al+2*be
def _imstr(y):
    if y==1: return "i"
    if y==-1: return "-i"
    if y.denominator==1: return f"{y}i"
    return f"({fr(y)})i"
def fmtG(ar,ai):
    if ar==0 and ai==0: return "0"
    if ai==0: return fr(ar)
    if ar==0: return _imstr(ai)
    if ai>0: return f"{fr(ar)} + {_imstr(ai)}"
    return f"{fr(ar)} - {_imstr(-ai)}"
def _rat_sqrt2(r):
    r=Fraction(r); p,q=r.numerator,r.denominator
    if p==0: return "0"
    if q==1:
        if p==1: return "√2"
        if p==-1: return "-√2"
        return f"{p}√2"
    if p==1: return f"√2/{q}"
    if p==-1: return f"-√2/{q}"
    return f"{p}√2/{q}"
def fmtB(br,bi):
    if bi==0: return _rat_sqrt2(br)
    if br==0:
        t=_rat_sqrt2(bi)
        return t+"i" if bi.denominator==1 else "("+t+")i"
    return "("+fmtG(br,bi)+")√2"
def fmt(a):
    ar,ai,br,bi=a
    if br==0 and bi==0: return fmtG(ar,ai)
    if ar==0 and ai==0: return fmtB(br,bi)
    return fmtG(ar,ai)+" + "+fmtB(br,bi)
def _sqfree(pq):
    s=1; m=pq; d=2
    while d*d<=m:
        while m%(d*d)==0:
            m//=d*d; s*=d
        d+=1
    return s,m
def fmtmod(p):
    p=Fraction(p)
    if p==0: return "0"
    num,den=p.numerator,p.denominator; pq=num*den; s,m=_sqfree(pq)
    if m==1: return fr(Fraction(s,den))
    g=math.gcd(s,den); s//=g; den//=g
    if den==1: return f"{s}√{m}" if s!=1 else f"√{m}"
    return f"{s}√{m}/{den}" if s!=1 else f"√{m}/{den}"
def fmtvec(v): return ", ".join(fmt(a) for a in v)
def fmtmat(m): return "["+", ".join("["+", ".join(fmt(a) for a in row)+"]" for row in m)+"]"
def matvec(M,v):
    out=[]
    for row in M:
        acc=C(0)
        for a,b in zip(row,v): acc=cadd(acc,cmul(a,b))
        out.append(acc)
    return out
def matmul(A,B):
    n=len(A); mm=len(B[0]); k=len(B); out=[]
    for i in range(n):
        row=[]
        for j in range(mm):
            acc=C(0)
            for t in range(k): acc=cadd(acc,cmul(A[i][t],B[t][j]))
            row.append(acc)
        out.append(row)
    return out
def inner(u,v):
    acc=C(0)
    for a,b in zip(u,v): acc=cadd(acc,cmul(cconj(a),b))
    return acc
def tensor(a,b): return [cmul(x,y) for x in a for y in b]
def outer(psi): return [[cmul(a,cconj(b)) for b in psi] for a in psi]
def ptrace2(rho,second=True):
    if second:
        return [[cadd(rho[0][0],rho[1][1]),cadd(rho[0][2],rho[1][3])],[cadd(rho[2][0],rho[3][1]),cadd(rho[2][2],rho[3][3])]]
    return [[cadd(rho[0][0],rho[2][2]),cadd(rho[0][1],rho[2][3])],[cadd(rho[1][0],rho[3][2]),cadd(rho[1][1],rho[3][3])]]
S2=C(0,0,Fraction(1,2)); IS2=C(0,0,0,Fraction(1,2))
G1={"X":[[C(0),C(1)],[C(1),C(0)]],"Y":[[C(0),C(0,-1)],[C(0,1),C(0)]],"Z":[[C(1),C(0)],[C(0),C(-1)]],"H":[[S2,S2],[S2,cneg(S2)]],"S":[[C(1),C(0)],[C(0),C(0,1)]],"T":[[C(1),C(0)],[C(0),C(0,0,Fraction(1,2),Fraction(1,2))]],"I":[[C(1),C(0)],[C(0),C(1)]]}
K1={"|0>":[C(1),C(0)],"|1>":[C(0),C(1)],"|+>":[S2,S2],"|->":[S2,cneg(S2)],"|i>":[S2,IS2],"|-i>":[S2,cneg(IS2)]}
CNOT=[[C(1),C(0),C(0),C(0)],[C(0),C(1),C(0),C(0)],[C(0),C(0),C(0),C(1)],[C(0),C(0),C(1),C(0)]]
CZ=[[C(1),C(0),C(0),C(0)],[C(0),C(1),C(0),C(0)],[C(0),C(0),C(1),C(0)],[C(0),C(0),C(0),C(-1)]]
SWAP=[[C(1),C(0),C(0),C(0)],[C(0),C(0),C(1),C(0)],[C(0),C(1),C(0),C(0)],[C(0),C(0),C(0),C(1)]]
G2={"CNOT":CNOT,"CZ":CZ,"SWAP":SWAP}
K2={"|00>":[C(1),C(0),C(0),C(0)],"|01>":[C(0),C(1),C(0),C(0)],"|10>":[C(0),C(0),C(1),C(0)],"|11>":[C(0),C(0),C(0),C(1)],"|Phi+>":[S2,C(0),C(0),S2],"|Phi->":[S2,C(0),C(0),cneg(S2)],"|Psi+>":[C(0),S2,S2,C(0)],"|Psi->":[C(0),S2,cneg(S2),C(0)],"|++>":[C(Fraction(1,2))]*4,"|+0>":[S2,C(0),S2,C(0)],"|0+>":[S2,S2,C(0),C(0)],"|3411>":[C(Fraction(3,5)),C(0),C(0),C(Fraction(4,5))],"|34x0>":[C(Fraction(3,5)),C(0),C(Fraction(4,5)),C(0)],"|122>":[C(Fraction(1,3)),C(Fraction(2,3)),C(Fraction(2,3)),C(0)],"|34x12>":[C(Fraction(3,13)),C(Fraction(36,65)),C(Fraction(4,13)),C(Fraction(48,65))],"|512>":[C(Fraction(5,13)),C(0),C(0),C(Fraction(12,13))],"|815>":[C(Fraction(8,17)),C(0),C(0),C(Fraction(15,17))],"|724>":[C(Fraction(7,25)),C(0),C(0),C(Fraction(24,25))]}
PY={"|3,4>":[C(Fraction(3,5)),C(Fraction(4,5))],"|4,3>":[C(Fraction(4,5)),C(Fraction(3,5))],"|4,-3>":[C(Fraction(4,5)),C(Fraction(-3,5))],"|5,12>":[C(Fraction(5,13)),C(Fraction(12,13))],"|8,15>":[C(Fraction(8,17)),C(Fraction(15,17))],"|7,24>":[C(Fraction(7,25)),C(Fraction(24,25))],"|20,21>":[C(Fraction(20,29)),C(Fraction(21,29))],"|12,5>":[C(Fraction(12,13)),C(Fraction(5,13))]}
def dyadic_log2(p):
    p=Fraction(p)
    assert p>0 and p<=1
    if p==1: return 0
    assert p.numerator==1
    d=p.denominator; assert d&(d-1)==0
    return d.bit_length()-1
def entropy_bits(probs):
    total=Fraction(0)
    for p in probs:
        p=Fraction(p)
        if p==0: continue
        total+=p*dyadic_log2(p)
    return total
def grover_sin(n,s):
    assert n%2==1
    total=Fraction(0); c=1-s*s
    for j in range(1,n+1,2):
        term=Fraction(math.comb(n,j))*s**j*c**((n-j)//2)
        if ((j-1)//2)%2==1: term=-term
        total+=term
    return total
def lip_max(coeffs):
    def ev(t):
        v=Fraction(0)
        for c in reversed(coeffs): v=v*t+c
        return v
    cands=[Fraction(0),Fraction(1)]
    if len(coeffs)>=3 and coeffs[2]!=0:
        tv=-coeffs[1]/(2*coeffs[2])
        if 0<=tv<=1: cands.append(tv)
    return max(abs(ev(t)) for t in cands)

def pderiv(p):
    return [p[i]*i for i in range(1,len(p))] or [Fraction(0)]
def pmul(p,q):
    r=[Fraction(0)]*(len(p)+len(q)-1)
    for i,a in enumerate(p):
        for j,b in enumerate(q): r[i+j]+=a*b
    return r
def psub(p,q):
    r=[Fraction(0)]*max(len(p),len(q))
    for i,a in enumerate(p): r[i]+=a
    for i,b in enumerate(q): r[i]-=b
    return r
def pev(p,t):
    v=Fraction(0)
    for c in reversed(p): v=v*t+c
    return v
def fval(P,Q,t): return pev(P,t)/pev(Q,t)
def fnum(P,Q):
    return psub(pmul(pderiv(P),Q),pmul(P,pderiv(Q)))
def grid_opt(P,Q,mode):
    best=None; bt=None
    for k in range(9):
        t=Fraction(k,8); v=fval(P,Q,t)
        if best is None or (mode=="max" and v>best) or (mode=="min" and v<best): best=v; bt=t
    return best,bt
def lip_bound(N):
    while len(N)>1 and N[-1]==0: N=N[:-1]
    L=4*lip_max(N)
    return L
P=['0', '2', '-2']
Q=['1', '-2', '2']
P=[Fraction(x) for x in P]; Q=[Fraction(x) for x in Q]
best,bt=grid_opt(P,Q,'max'); N=fnum(P,Q); L=lip_bound(N); bound=L/16
print(f"the grid maximum of {fr(P[1]/2)} times the X expectation over t = 0, 1/8, ..., 1 is {fr(best)} at t={fr(bt)}, Lipschitz grid bound {fr(bound)}")
