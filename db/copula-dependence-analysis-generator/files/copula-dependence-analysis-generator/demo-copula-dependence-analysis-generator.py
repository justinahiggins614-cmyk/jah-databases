from fractions import Fraction as F
pairs=[(F(1,4),F(1,4)),(F(1,2),F(1,2)),(F(3,4),F(1,4)),(F(1,4),F(3,4)),(F(1,2),F(3,4)),(F(3,4),F(3,4))]; u0=F(1,2); v0=F(1,2)
c=sum(1 for (u,v) in pairs if u<=u0 and v<=v0)
print(f'empirical copula C({u0}, {v0}) = {F(c,len(pairs))} for {len(pairs)} pairs')
