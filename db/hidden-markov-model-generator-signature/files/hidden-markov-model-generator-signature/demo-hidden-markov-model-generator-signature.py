from fractions import Fraction
obs='HH'
e={'H':(Fraction(3,4),Fraction(1,4)),'T':(Fraction(1,4),Fraction(3,4))}
al=[Fraction(1,2)*e[obs[0]][0],Fraction(1,2)*e[obs[0]][1]]
for o in obs[1:]:
    al=[(al[0]*Fraction(3,4)+al[1]*Fraction(1,4))*e[o][0],(al[0]*Fraction(1,4)+al[1]*Fraction(3,4))*e[o][1]]
lik=al[0]+al[1]
print(f'likelihood of {obs} = {lik}')
