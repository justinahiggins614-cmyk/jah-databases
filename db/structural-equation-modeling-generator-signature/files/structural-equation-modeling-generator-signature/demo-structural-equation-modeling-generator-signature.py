from fractions import Fraction
xs=[1, 2, 3]; ys=[2, 4, 5]
n=len(xs); mx=Fraction(sum(xs),n); my=Fraction(sum(ys),n)
cov=Fraction(sum((Fraction(x)-mx)*(Fraction(y)-my) for x,y in zip(xs,ys)),n)
var=Fraction(sum((Fraction(x)-mx)**2 for x in xs),n)
print(f'path coefficient = {cov/var}')
