a,b=1,0
lap=2*a+2*b
print(f'x^2 is subharmonic: Laplacian {lap} >= 0') if lap>=0 else print(f'x^2 is not subharmonic: Laplacian {lap} < 0')
