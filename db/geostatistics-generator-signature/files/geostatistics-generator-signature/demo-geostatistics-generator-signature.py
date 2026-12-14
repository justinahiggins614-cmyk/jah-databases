from fractions import Fraction
zs=[1, 2, 3, 4]; h=1
pairs=[(zs[i],zs[i+h]) for i in range(len(zs)-h)]
gamma=Fraction(sum((Fraction(a)-Fraction(b))**2 for a,b in pairs),2*len(pairs))
print(f'gamma = {gamma}')
