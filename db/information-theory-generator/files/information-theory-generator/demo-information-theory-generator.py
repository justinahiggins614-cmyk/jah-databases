from fractions import Fraction
probs=[Fraction(1,2),Fraction(1,2)]
H=sum(p*(p.denominator.bit_length()-1) for p in probs)
print(f'H = {H} bits')
