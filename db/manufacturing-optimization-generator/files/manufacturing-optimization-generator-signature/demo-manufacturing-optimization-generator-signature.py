D,S,H=1000,50,7
Sv=14285.714285714286
x=Sv
for _ in range(100):
    y=(x+Sv/x)/2
    if abs(y-x)<1e-12:
        x=y
        break
    x=y
print(f'Q* = {x:.6f} units')
