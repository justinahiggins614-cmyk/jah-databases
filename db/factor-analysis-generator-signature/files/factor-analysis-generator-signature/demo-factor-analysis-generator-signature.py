from fractions import Fraction
loadings=[Fraction(1,2),Fraction(1,2)]
h2=sum(l*l for l in loadings)
print(f'communality = {h2}')
