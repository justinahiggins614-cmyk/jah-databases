from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def cadd(a,b): return (a[0]+b[0], a[1]+b[1])
def cmul(a,b): return (a[0]*b[0]-a[1]*b[1], a[0]*b[1]+a[1]*b[0])
def cscale(a,s): return (a[0]*s, a[1]*s)
Z=(Fraction(0),Fraction(0)); ONE=(Fraction(1),Fraction(0))
def matmul(A,B):
    return [[cadd(cmul(A[i][0],B[0][j]), cmul(A[i][1],B[1][j])) for j in range(2)] for i in range(2)]
def matvec(A,v):
    return [cadd(cmul(A[i][0],v[0]), cmul(A[i][1],v[1])) for i in range(2)]
def cayley(a,b,h):
    al=Fraction(h)/2*a; be=Fraction(h)/2*b
    M=[[(ONE[0], be),(Z[0], al)],[(Z[0], al),(ONE[0], -be)]]
    N=[[(ONE[0], -be),(Z[0], -al)],[(Z[0], -al),(ONE[0], be)]]
    det=Fraction(1)+al*al+be*be
    adj=[[M[1][1], (-M[0][1][0], -M[0][1][1])],[(-M[1][0][0], -M[1][0][1]), M[0][0]]]
    U=matmul(N, adj)
    return [[cscale(U[i][j], Fraction(1)/det) for j in range(2)] for i in range(2)]
def evolve(U, psi, N):
    for _ in range(N): psi=matvec(U, psi)
    return psi
def prob0(psi): return psi[0][0]**2+psi[0][1]**2
def expectZ(psi): return prob0(psi)-(psi[1][0]**2+psi[1][1]**2)
def overlap2(p,q):
    o=cadd(cmul((p[0][0],-p[0][1]),q[0]), cmul((p[1][0],-p[1][1]),q[1]))
    return o[0]**2+o[1]**2
def rotX():
    return [[(Fraction(3,5),Fraction(0)),(Fraction(0),Fraction(-4,5))],[(Fraction(0),Fraction(-4,5)),(Fraction(3,5),Fraction(0))]]
def rotZ():
    return [[(Fraction(5,13),Fraction(-12,13)),Z],[Z,(Fraction(5,13),Fraction(12,13))]]
a=Fraction('6/5'); b=Fraction('8/5'); psi=[(Fraction(1, 1), Fraction(0, 1)), (Fraction(0, 1), Fraction(0, 1))]
p1=prob0(evolve(cayley(a,b,Fraction(1)), psi, 3)); p2=prob0(evolve(cayley(a,b,Fraction(1,2)), psi, 6)); bd=abs(p1-p2)
print(f"Cayley evolution of |0> under H = {fr(a)} X + {fr(b)} Z with step 1 for 3 steps gives P(0) = {fr(p1)}, step-refinement bound {fr(bd)}")
