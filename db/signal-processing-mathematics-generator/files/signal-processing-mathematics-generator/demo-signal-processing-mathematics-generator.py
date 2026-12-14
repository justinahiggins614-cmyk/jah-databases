a=[1, 2, 3]; b=[1, 1]
y=[sum(a[i]*b[j-i] for i in range(len(a)) if 0<=j-i<len(b)) for j in range(len(a)+len(b)-1)]
print(f'y = {y}')
