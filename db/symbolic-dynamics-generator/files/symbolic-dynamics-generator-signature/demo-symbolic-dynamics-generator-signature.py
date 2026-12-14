import math
A=[[1, 1], [1, 0]]
def matmul(X,Y):
    return [[sum(X[i][t]*Y[t][j] for t in range(len(Y))) for j in range(len(Y[0]))] for i in range(len(X))]
def matpow(M,e):
    k=len(M); R=[[1 if i==j else 0 for j in range(k)] for i in range(k)]; B=[r[:] for r in M]
    while e>0:
        if e%2==1: R=matmul(R,B)
        B=matmul(B,B); e//=2
    return R
Wn=sum(sum(r) for r in matpow(A,4)); Wm=sum(sum(r) for r in matpow(A,3))
hn=math.log(Wn)/4; hm=math.log(Wm)/3; gap=abs(hn-hm)
print(f"the shift of finite type with adjacency matrix [[1, 1], [1, 0]] has {Wn} admissible words of length 4; the entropy estimate from length 4 is {hn:.4f}, with a convergence gap of {gap:.4f}")
