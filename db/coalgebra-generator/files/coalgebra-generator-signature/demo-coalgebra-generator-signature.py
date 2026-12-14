from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def mstr(M): return "["+", ".join("["+", ".join(fr(x) for x in row)+"]" for row in M)+"]"
def dstr(x):
    if isinstance(x, list): return "["+", ".join(dstr(v) for v in x)+"]"
    return fr(x)
def C(n,k): return Fraction(math.comb(n,k))
n=0
M=[[C(n,i) if i+j==n else Fraction(0) for j in range(n+1)] for i in range(n+1)]
print(f"coproduct of x^{n} in the divided power coalgebra is {mstr(M)}")
