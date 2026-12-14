from fractions import Fraction
v,k,lam=7,3,1
b=Fraction(lam*v*(v-1),k*(k-1)); r=Fraction(lam*(v-1),k-1)
print(f'complement of the ({v}, {k}, {lam}) design has parameters ({v}, {v-k}, {b-2*r+lam})')
