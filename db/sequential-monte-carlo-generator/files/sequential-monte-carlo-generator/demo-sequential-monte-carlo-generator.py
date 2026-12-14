from fractions import Fraction as F
import math
L=[1, 2, 1]; i=0
w=F(L[i],sum(L))
b=math.sqrt(float(w)*(1-float(w))/100)
print(f'SMC normalized weight w_{i+1} = {w} for likelihoods {L} (standard error bound {b:.6f} with N = 100 particles)')
