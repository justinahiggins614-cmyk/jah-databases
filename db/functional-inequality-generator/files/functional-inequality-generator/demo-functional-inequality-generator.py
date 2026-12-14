from fractions import Fraction
k,m,j,n=2,1,3,2
ip=Fraction(k*j,m+n+1); nf2=Fraction(k*k,2*m+1); ng2=Fraction(j*j,2*n+1)
print(f'Cauchy-Schwarz check for 2*x and 3*x^2: ({ip})^2 = {ip*ip} <= {nf2*ng2} = ({nf2}) * ({ng2})')
