from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def pt(p):
    return "(" + ", ".join(fr(v) for v in p) + ")"
def mat(m):
    return "[" + ", ".join("[" + ", ".join(fr(v) for v in row) + "]" for row in m) + "]"
def rot(axis,deg):
    if axis=='x':
        if deg==90: return [[1,0,0],[0,0,-1],[0,1,0]]
        if deg==180: return [[1,0,0],[0,-1,0],[0,0,-1]]
        return [[1,0,0],[0,0,1],[0,-1,0]]
    if axis=='y':
        if deg==90: return [[0,0,1],[0,1,0],[-1,0,0]]
        if deg==180: return [[-1,0,0],[0,1,0],[0,0,-1]]
        return [[0,0,-1],[0,1,0],[1,0,0]]
    if deg==90: return [[0,-1,0],[1,0,0],[0,0,1]]
    if deg==180: return [[-1,0,0],[0,-1,0],[0,0,1]]
    return [[0,1,0],[-1,0,0],[0,0,1]]
def matmul(A,B):
    return [[sum(A[i][k]*B[k][j] for k in range(3)) for j in range(3)] for i in range(3)]
def matvec(A,v):
    return [sum(A[i][k]*v[k] for k in range(3)) for i in range(3)]
def det3(A):
    return A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0])
R=rot('x',90)
print(f"rotation matrix about x by 90 degrees is {mat(R)}")
