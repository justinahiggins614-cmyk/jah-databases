A=[0, 1],[0, 0]; B=[0, 0],[1, 0]
def mm(X,Y): return [[sum(X[i][k]*Y[k][j] for k in range(2)) for j in range(2)] for i in range(2)]
AB=mm(A,B); BA=mm(B,A)
C=[[AB[i][j]-BA[i][j] for j in range(2)] for i in range(2)]
def fm(M): return '[['+str(M[0][0])+', '+str(M[0][1])+'], ['+str(M[1][0])+', '+str(M[1][1])+']]'
print(f'commutator of {fm(A)} and {fm(B)} = {fm(C)}')
