from fractions import Fraction
parts=[[9, 10], [4, 5], [5, 6]]
R=Fraction(1,1)
for n,d in parts:
    R*=Fraction(n,d)
print(f'R = {R}')
