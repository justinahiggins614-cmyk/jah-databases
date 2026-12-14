import math
A = ['true', 'false']
B = ['true', 'false']
n = math.factorial(len(A)) if len(A) == len(B) else 0
print(f'equivalences = {n}')

