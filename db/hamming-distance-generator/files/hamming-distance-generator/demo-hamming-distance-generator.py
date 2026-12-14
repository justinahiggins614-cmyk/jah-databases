a=[1, 0, 1, 1]; b=[1, 0, 0, 1]
d=sum(1 for x,y in zip(a,b) if x!=y)
print(f'Hamming distance = {d}')
