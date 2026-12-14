a,b=2,6
v=b//a if b>0 else 0
fx=f'{a} x - {b}' if b>=0 else f'{a} x + {-b}'
print(f'the variational inequality with F(x) = {fx} on x >= 0 has solution x = {v}')
