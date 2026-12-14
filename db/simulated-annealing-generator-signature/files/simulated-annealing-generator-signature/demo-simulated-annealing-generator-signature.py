from fractions import Fraction
T0,rn,rd,k=10,1,2,3
T=Fraction(T0)*Fraction(rn,rd)**k
print(f'temperature after {k} steps = {T}')
