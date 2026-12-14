from fractions import Fraction
x=[1, 2, 3, 4]
pw=[(1,0),(0,-1),(-1,0),(0,1)]
X=[]
for k in range(4):
    re=Fraction(0); im=Fraction(0)
    for n in range(4):
        p=pw[(n*k)%4]
        re+=x[n]*p[0]; im+=x[n]*p[1]
    X.append((re,im))
S=sum(v*v for v in x)
mag=sum(r*r+i*i for r,i in X)
print(f"Parseval identity for {x}: sum of squares is {S} and (1/4) sum of |DFT|^2 is {mag//4}")
