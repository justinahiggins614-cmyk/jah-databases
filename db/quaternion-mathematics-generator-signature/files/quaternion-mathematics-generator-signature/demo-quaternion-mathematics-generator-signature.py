from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def pt(p):
    return "(" + ", ".join(fr(v) for v in p) + ")"
def mat(m):
    return "[" + ", ".join("[" + ", ".join(fr(v) for v in row) + "]" for row in m) + "]"
def qmul(p,q):
    return (p[0]*q[0]-p[1]*q[1]-p[2]*q[2]-p[3]*q[3], p[0]*q[1]+p[1]*q[0]+p[2]*q[3]-p[3]*q[2], p[0]*q[2]-p[1]*q[3]+p[2]*q[0]+p[3]*q[1], p[0]*q[3]+p[1]*q[2]-p[2]*q[1]+p[3]*q[0])
def cross(u,v):
    return (u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0])
def qrot(q,v):
    s=q[0]; u=q[1:]
    c1=cross(u,v); c2=cross(u,c1)
    return tuple(v[i]+2*s*c1[i]+2*c2[i] for i in range(3))
p=(1, 2, 3, 4); q=(5, 6, 7, 8)
r=qmul(tuple(Fraction(x) for x in p),tuple(Fraction(x) for x in q))
print(f"quaternion {pt(p)} times {pt(q)} is {pt(r)}")
