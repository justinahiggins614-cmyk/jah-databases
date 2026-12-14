from fractions import Fraction
alts=[[8, 6], [7, 9]]; w1,w2=1,1
s=[Fraction(w1*a[0]+w2*a[1],w1+w2) for a in alts]
k=s.index(max(s))+1
print(f'the weighted-sum winner with weights ({w1}, {w2}) for scores {alts} is alternative {k} with score {max(s)}')
