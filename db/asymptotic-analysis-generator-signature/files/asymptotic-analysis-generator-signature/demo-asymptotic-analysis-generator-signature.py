# Stirling approximation of 5!
import math
n=5
S=math.sqrt(2*math.pi)*n**(n+0.5)*math.exp(-n)
bound=S*(math.exp(1/(12*n))-1)
print(f'5! = {math.factorial(n)}, Stirling = {S:.6f}, error bound = {bound:.9f}')
