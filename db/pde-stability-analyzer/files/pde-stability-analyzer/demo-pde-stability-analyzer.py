from fractions import Fraction as F
c,dt,dx=2,F(1,4),F(1,1)
cfl=c*dt/dx
print(f'CFL number = {cfl}: {"stable" if cfl<=1 else "unstable"} for c = {c}, dt = {dt}, dx = {dx}')
