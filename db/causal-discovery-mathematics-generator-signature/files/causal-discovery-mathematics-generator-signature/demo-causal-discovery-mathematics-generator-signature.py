from fractions import Fraction as F
T=[[10, 10], [10, 10]]
a,b,c,d=T[0][0],T[0][1],T[1][0],T[1][1]
n=a+b+c+d
chi=F(n*(a*d-b*c)**2,(a+b)*(c+d)*(a+c)*(b+d))
dec='removed' if chi<1 else 'kept'
print(f'candidate causal skeleton test: chi-square = {chi} for table {T}, candidate edge {dec}')
