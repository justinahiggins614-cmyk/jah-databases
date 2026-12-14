from fractions import Fraction as F
a=F(0,1); x0=F(1,1); tol=F(1,1024)
e=abs(x0-a); k=0
while e>tol: e=e/2; k+=1
print(f'gradient descent iterations = {k} to tolerance {tol}')
