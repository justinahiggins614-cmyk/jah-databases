from fractions import Fraction as F
A=[[1, 2], [2, 3]]; B=[[0, 1], [1, 1]]
A=[[F(x) for x in r] for r in A]; B=[[F(x) for x in r] for r in B]
def mm(X,Y): return [[sum(X[i][k]*Y[k][j] for k in range(2)) for j in range(2)] for i in range(2)]
C=[[ (mm(A,B)[i][j]+mm(B,A)[i][j])/2 for j in range(2)] for i in range(2)]
def fm(M):
    def s(x): return str(x.numerator) if x.denominator==1 else f'{x.numerator}/{x.denominator}'
    return '[['+s(M[0][0])+', '+s(M[0][1])+'], ['+s(M[1][0])+', '+s(M[1][1])+']]'
print(f'{fm(A)} ∘ {fm(B)} = {fm(C)}')
