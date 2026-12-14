import random, math
random.seed(1)
n = 10000
hits = 0
for i in range(n):
    x = random.random(); y = random.random()
    if x*x + y*y <= 1: hits += 1
pi = 4*hits/n
se = 4*math.sqrt((hits/n)*(1-hits/n)/n)
print(f'pi estimate = {pi:.6f}, standard error = {se:.6f}, samples = {n}')

