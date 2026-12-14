import math
p=1/8
h2=-p*math.log2(p)-(1-p)*math.log2(1-p)
print(f'rate-distortion value = {1-h2:.6f} bits')
