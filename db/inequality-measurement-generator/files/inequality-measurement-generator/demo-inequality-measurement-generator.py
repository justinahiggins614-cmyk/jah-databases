inc=[10, 20, 30, 40]
from fractions import Fraction
n=len(inc); mean=Fraction(sum(inc), n)
s=sum(abs(x-y) for x in inc for y in inc)
g=Fraction(s, 2*n*n)/mean if mean else Fraction(0)
print(f'Gini coefficient for incomes 10, 20, 30, 40 is {g}')
