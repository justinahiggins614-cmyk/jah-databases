from fractions import Fraction
v,k,lam=7,3,1
b=Fraction(lam*v*(v-1),k*(k-1)); r=Fraction(lam*(v-1),k-1)
print(f'BIBD with v = {v}, k = {k}, lambda = {lam} has b = {b} blocks and r = {r}')
