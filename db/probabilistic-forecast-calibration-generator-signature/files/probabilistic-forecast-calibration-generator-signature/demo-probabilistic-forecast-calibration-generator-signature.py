from fractions import Fraction as F
f=[F(1,2),F(1,2),F(1,2),F(1,2)]; o=[1, 0, 1, 0]
b=sum(((a-c)**2 for a,c in zip(f,o)),F(0))/len(f)
fs="[1/2, 1/2, 1/2, 1/2]"
print(f'Brier score = {b} for forecasts {fs} and outcomes {o}')
