import math
def rep_euler(x0,s,T,n):
    h=T/n; x=x0
    for _ in range(n):
        x=x+h*x*(1-x)*s
    return x
def allele_iter(p0,s,n):
    p=p0
    for _ in range(n):
        p=p*(1+s)/(1+s*p)
    return p
def hd_euler(x0,V,C,T,n):
    h=T/n; x=x0
    for _ in range(n):
        x=x+h*x*(1-x)*(V-C*x)/2
    return x
x1=rep_euler(0.5,0.1,10,1000)
print(f"Replicator dynamics from frequency { 0.5 } with selection { 0.1 } reaches {x1:.4f} at time { 10 }")
