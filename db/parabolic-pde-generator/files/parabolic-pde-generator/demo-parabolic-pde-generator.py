k,t=1,0
v='1' if t==0 else ('exp(-pi^2)' if k==1 else f'exp(-{k*k}*pi^2)')
print(f'heat decay factor exp(-{k}^2*pi^2*t) at t = {t} is {v}')
