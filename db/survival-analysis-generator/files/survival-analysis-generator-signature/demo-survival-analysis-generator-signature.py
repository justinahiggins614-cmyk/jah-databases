from fractions import Fraction
atrisk=[10, 7, 4]; deaths=[3, 3, 2]
S=Fraction(1,1)
for n_i,d_i in zip(atrisk,deaths): S*=Fraction(n_i-d_i,n_i)
print(f'S(3) = {S}')

