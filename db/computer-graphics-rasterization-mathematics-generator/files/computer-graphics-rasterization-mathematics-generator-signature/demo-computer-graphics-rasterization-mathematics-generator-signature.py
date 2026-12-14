from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def pt(p):
    return "(" + ", ".join(fr(v) for v in p) + ")"
def mat(m):
    return "[" + ", ".join("[" + ", ".join(fr(v) for v in row) + "]" for row in m) + "]"
def area2(A,B,C):
    return (B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])
P=(1, 1); A=(0, 0); B=(4, 0); C=(0, 4)
tot=area2(A,B,C)
l1=Fraction(area2(P,B,C),tot); l2=Fraction(area2(A,P,C),tot); l3=Fraction(area2(A,B,P),tot)
print(f"point {pt(P)} in triangle {pt(A)}, {pt(B)}, {pt(C)} has barycentric coordinates ({fr(l1)}, {fr(l2)}, {fr(l3)})")
