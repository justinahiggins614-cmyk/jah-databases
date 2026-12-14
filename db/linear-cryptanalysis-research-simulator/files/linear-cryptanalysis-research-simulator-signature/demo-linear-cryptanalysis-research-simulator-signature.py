S=[12, 5, 6, 11, 9, 0, 10, 13, 3, 14, 15, 8, 4, 7, 1, 2]
a=1; b=5
par=lambda v: bin(v).count('1')%2
v=sum(1 for x in range(16) if par(a&x)==par(b&S[x]))-8
print(f'LAT: input mask {a}, output mask {b} is {v}, bias {v}/16 = {v/16:.4f}')
