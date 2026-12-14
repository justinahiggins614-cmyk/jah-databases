import math
def log_euler(N0,r,K,t,n):
    h=t/n; N=N0
    for _ in range(n):
        N=N+h*r*N*(1-N/K)
    return N
def comp_euler(r1,r2,K1,K2,a12,a21,N1,N2,T,n):
    h=T/n
    for _ in range(n):
        d1=r1*N1*(1-(N1+a12*N2)/K1); d2=r2*N2*(1-(N2+a21*N1)/K2)
        N1=N1+h*d1; N2=N2+h*d2
    return N1,N2
def shannon(ps):
    return -sum(p*math.log(p) for p in ps)
closed=1000/(1+((1000-10)/10)*math.exp(-0.5*10))
print(f"Logistic growth from { 10 } with rate { 0.5 } and carrying capacity { 1000 } reaches {closed:.4f} at time { 10 }")
