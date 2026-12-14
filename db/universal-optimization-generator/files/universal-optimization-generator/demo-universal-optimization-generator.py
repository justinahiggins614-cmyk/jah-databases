import math
a,b,lo,hi,tol=1,0,-2,4,0.001
gr=(math.sqrt(5)-1)/2
c=hi-gr*(hi-lo); d=lo+gr*(hi-lo)
fc=(c-a)*(c-a)+b; fd=(d-a)*(d-a)+b; it=0
while hi-lo>tol and it<100:
    it+=1
    if fc<fd:
        hi=d; d=c; fd=fc; c=hi-gr*(hi-lo); fc=(c-a)*(c-a)+b
    else:
        lo=c; c=d; fc=fd; d=lo+gr*(hi-lo); fd=(d-a)*(d-a)+b
x=(lo+hi)/2; bound=(hi-lo)/2; fx=(x-a)*(x-a)+b
print(f'x* = {x:.6f}, f(x*) = {fx:.6f}, iterations = {it}, error bound = {bound:.6f}')
