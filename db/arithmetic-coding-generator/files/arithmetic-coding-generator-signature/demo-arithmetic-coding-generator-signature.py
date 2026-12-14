from fractions import Fraction
probs=[Fraction(1,2), Fraction(1,2)]
msg=[0]
cum=[Fraction(0)]
for p in probs: cum.append(cum[-1]+p)
low,high=Fraction(0),Fraction(1)
for s in msg:
    rng=high-low
    low,high=low+rng*cum[s],low+rng*cum[s+1]
print(f'interval = [{low}, {high})')
