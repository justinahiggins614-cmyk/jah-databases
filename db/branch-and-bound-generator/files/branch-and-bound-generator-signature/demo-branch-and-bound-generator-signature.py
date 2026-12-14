from fractions import Fraction
b1,b2,c1,c2=5,5,3,2
cand=[(Fraction(0),Fraction(0)),(Fraction(b1),Fraction(0)),(Fraction(0),Fraction(b1,2)),(Fraction(b2,2),Fraction(0)),(Fraction(0),Fraction(b2)),(Fraction(2*b2-b1,3),Fraction(2*b1-b2,3))]
best=None; bestpt=None
for x,y in cand:
    if x>=0 and y>=0 and x+2*y<=b1 and 2*x+y<=b2:
        v=c1*x+c2*y
        if best is None or v>best: best=v; bestpt=(x,y)
print(f'relaxation optimum = {best}')
