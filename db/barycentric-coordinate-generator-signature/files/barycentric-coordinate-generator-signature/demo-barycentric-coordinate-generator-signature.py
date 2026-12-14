from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
A=[0, 0]; B=[4, 0]; C=[0, 3]; P=[1, 1]
den=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1])
l1=Fraction((B[1]-C[1])*(P[0]-C[0])+(C[0]-B[0])*(P[1]-C[1]), den)
l2=Fraction((C[1]-A[1])*(P[0]-C[0])+(A[0]-C[0])*(P[1]-C[1]), den)
l3=1-l1-l2
print("barycentric coordinates of " + vs(P) + " in triangle " + vs(A) + ", " + vs(B) + ", " + vs(C) + " are [" + fr(l1) + ", " + fr(l2) + ", " + fr(l3) + "]")
