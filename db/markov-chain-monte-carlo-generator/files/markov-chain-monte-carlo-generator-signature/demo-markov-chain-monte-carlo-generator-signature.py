from fractions import Fraction as F
import math
P=[[1, 4], [1, 2], [1, 4]]; x=1; y=0
pi=[F(n,d) for n,d in P]
alpha=min(F(1),pi[y]/pi[x])
b=math.sqrt(float(alpha)*(1-float(alpha))/100)
print(f'Metropolis-Hastings acceptance probability = {alpha} from state {x} to state {y} (standard error bound {b:.6f} with N = 100 proposed moves)')
