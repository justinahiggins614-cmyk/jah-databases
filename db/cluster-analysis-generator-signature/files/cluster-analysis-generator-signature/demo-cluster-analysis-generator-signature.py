from fractions import Fraction
points=[1, 2, 8, 9]; c1,c2=1,9
g1=[p for p in points if abs(p-c1)<=abs(p-c2)]; g2=[p for p in points if abs(p-c1)>abs(p-c2)]
n1=Fraction(sum(g1),len(g1)); n2=Fraction(sum(g2),len(g2))
print(f'new centers = {n1}, {n2}')
