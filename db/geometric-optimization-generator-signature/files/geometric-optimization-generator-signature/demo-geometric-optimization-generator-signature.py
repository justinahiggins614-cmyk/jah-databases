a=3; c=1; x=0
for _ in range(12):
    x = x - 0.1*2*(x-a)
f=(x-a)**2+c
print(f'x = {x:.6f}, f = {f:.6f}')
