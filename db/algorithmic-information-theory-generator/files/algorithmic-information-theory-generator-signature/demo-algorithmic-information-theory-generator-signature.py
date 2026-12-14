from fractions import Fraction
lengths=[1, 2, 3, 3]
s=sum(Fraction(1,2)**l for l in lengths)
verdict='a prefix code exists' if s<=1 else 'no prefix code exists'
print(f'Kraft sum = {s}; {verdict}')
