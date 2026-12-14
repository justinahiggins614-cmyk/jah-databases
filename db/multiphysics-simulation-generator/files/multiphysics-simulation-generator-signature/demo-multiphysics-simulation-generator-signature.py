T0,Tenv,k,q=20.0,100.0,0.1,0.0
T=T0
for _ in range(10):
    T=T+1.0*(-k*(T-Tenv)+q)
print(f'T = {T:.6f} C after 10 steps')
