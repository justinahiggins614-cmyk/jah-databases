from fractions import Fraction
values=[1, 2, 3, 4, 5, 6]; probs=[Fraction(1,6), Fraction(1,6), Fraction(1,6), Fraction(1,6), Fraction(1,6), Fraction(1,6)]
E=sum(Fraction(v)*p for v,p in zip(values,probs))
Var=sum(p*(Fraction(v)-E)**2 for v,p in zip(values,probs))
print(f'E = {E}, Var = {Var}')
