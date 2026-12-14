from fractions import Fraction
triples=[[0, 0, 1, 4], [0, 1, 1, 4], [1, 0, 1, 4], [1, 1, 1, 4]]
px={}; py={}
for x,y,a,b in triples:
    p=Fraction(a,b); px[x]=px.get(x,Fraction(0))+p; py[y]=py.get(y,Fraction(0))+p
mi=Fraction(0)
for x,y,a,b in triples:
    p=Fraction(a,b); r=p/(px[x]*py[y])
    k=0 if r==1 else (r.numerator.bit_length()-1 if r>1 else -(r.denominator.bit_length()-1))
    mi+=p*k
print(f'mutual information = {mi} bits')
