from fractions import Fraction
probs=[Fraction(1,2), Fraction(1,2)]
lens=[1, 1]
L=sum((p*l for p,l in zip(probs,lens)),Fraction(0))
print(f'average codeword length = {L} bits')
