from fractions import Fraction as F
q=F(1,1); p=F(1,1); e=F(1,2)
H=(q*q+p*p)/2
ph=p-e*q/2; q1=q+e*ph; p1=ph-e*q1/2
drift=abs((q1*q1+p1*p1)/2-H)
print(f'Hamiltonian H = {H} for q = {q} and p = {p} (leapfrog energy drift bound {drift} at eps = {e})')
