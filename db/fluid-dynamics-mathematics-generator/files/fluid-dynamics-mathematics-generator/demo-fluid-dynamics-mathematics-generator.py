rho,p1,v1,v2,h1,h2=1000,200000,2,4,0,0
p2=p1+0.5*rho*(v1*v1-v2*v2)+rho*9.81*(h1-h2)
print(f'p2 = {p2:.2f} Pa')
