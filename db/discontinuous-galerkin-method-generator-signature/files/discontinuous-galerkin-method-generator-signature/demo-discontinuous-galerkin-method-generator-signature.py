from fractions import Fraction as F
a,uL,uR,mode=1,3,5,'upwind'
f=(a*uL if a>0 else a*uR) if mode=='upwind' else F(a*(uL+uR),2)
print(f'{mode} flux = {f} for a = {a}, uL = {uL}, uR = {uR}')
