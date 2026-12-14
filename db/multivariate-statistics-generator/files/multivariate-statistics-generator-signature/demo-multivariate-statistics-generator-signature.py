from fractions import Fraction
xs=[1, 2, 3]; ys=[2, 4, 6]
n=len(xs); mx=Fraction(sum(xs),n); my=Fraction(sum(ys),n)
cov=Fraction(sum((Fraction(x)-mx)*(Fraction(y)-my) for x,y in zip(xs,ys)),n)
print(f'covariance = {cov}')
