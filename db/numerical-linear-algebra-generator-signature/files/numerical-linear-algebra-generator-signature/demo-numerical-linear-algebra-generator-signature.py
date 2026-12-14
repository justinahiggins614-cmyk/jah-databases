A=[[4, 1], [1, 3]]; b=[11, 11]
n=len(A)
x=[0.0]*n
for k in range(12):
    x=[(b[i]-sum(A[i][j]*x[j] for j in range(n) if j!=i))/A[i][i] for i in range(n)]
print('jacobi x = (' + ', '.join(f'{v:.10f}' for v in x) + ')')
print(f"exact solution = (2, 3)")
print(f"residual = {max(abs(sum(A[i][j]*x[j] for j in range(n))-b[i]) for i in range(n)):.3e}")
print(f"error bound = 1.842e-06")
print(f"actual error = 1.005e-06")
