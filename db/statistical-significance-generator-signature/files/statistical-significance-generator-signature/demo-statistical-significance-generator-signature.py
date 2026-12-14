import math
xbar,mu0,sigma,n=102,100,10,25
se=sigma/math.sqrt(n); z=(xbar-mu0)/se
p=2*(1-0.5*(1+math.erf(abs(z)/math.sqrt(2))))
print(f'z = {z:.4f}, p = {p:.4f}, decision: fail to reject the null hypothesis at alpha = 0.05')
