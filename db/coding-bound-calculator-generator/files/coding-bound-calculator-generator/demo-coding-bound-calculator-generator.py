import math
from fractions import Fraction
n,d=7,3
t=(d-1)//2
v=sum(math.comb(n,i) for i in range(0,t+1))
B=Fraction(2**n,v)
print(f'Hamming bound = {B}')
