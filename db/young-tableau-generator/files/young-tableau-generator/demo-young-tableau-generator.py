import math
shape=[3, 2]
hooks=[]
for i,row in enumerate(shape):
    for j in range(row):
        right=row-j-1
        below=sum(1 for r in shape[i+1:] if r>j)
        hooks.append(right+below+1)
prod=1
for h in hooks: prod*=h
c=math.factorial(sum(shape))//prod
print(f'standard Young tableaux of shape {shape} = {c}')
