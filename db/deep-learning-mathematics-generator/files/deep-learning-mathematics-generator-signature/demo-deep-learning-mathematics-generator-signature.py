from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
A=[[1, 2], [3, 4]]; B=[[5, 6], [7, 8]]
C=[[sum(Fraction(A[i][k])*Fraction(B[k][j]) for k in range(2)) for j in range(2)] for i in range(2)]
m=lambda M: '['+', '.join('['+', '.join(fr(v) for v in row)+']' for row in M)+']'
print(f"matrix product of {m(A)} and {m(B)} is {m(C)}")
