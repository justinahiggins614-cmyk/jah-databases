c=(3, 2); A=[(1, 1), (2, 1)]; b=[12, 16]
best=None
for x in range(41):
    for y in range(41):
        if all(A[i][0]*x+A[i][1]*y<=b[i] for i in range(len(A))):
            v=c[0]*x+c[1]*y
            if best is None or v>best[0] or (v==best[0] and (x,y)<best[1]): best=(v,(x,y))
print(f'optimum x = {best[1][0]}, y = {best[1][1]}, value = {best[0]}')
