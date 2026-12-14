from fractions import Fraction as F
s0=F(0,1); d1=1; d2=1
U=[F(0),F(1,2),F(1)]
def v2(s):
    return min(2*(s+u-d2)**2+2*u for u in U)
v=min((s0+u-d1)**2+2*u+v2(s0+u-d1) for u in U)
print(f'minimum total cost approx = {v} from state {s0}')
