import math
def lv_euler(a,b,d,g,x,y,T,n):
    h=T/n
    for _ in range(n):
        dx=a*x-b*x*y; dy=d*x*y-g*y
        x=x+h*dx; y=y+h*dy
    return x,y
def lv_max(a,b,d,g,x,y,T,n):
    h=T/n; m=x
    for _ in range(n):
        dx=a*x-b*x*y; dy=d*x*y-g*y
        x=x+h*dx; y=y+h*dy
        if x>m: m=x
    return m
def lv_peaks(a,b,d,g,x,y,T,n):
    h=T/n; xs=[x]
    for _ in range(n):
        dx=a*x-b*x*y; dy=d*x*y-g*y
        x=x+h*dx; y=y+h*dy; xs.append(x)
    peaks=[]
    for i in range(1,n):
        if xs[i]>xs[i-1] and xs[i]>=xs[i+1]: peaks.append(i*h)
    return peaks
x1,y1=lv_euler(1,0.1,0.075,1.5,40,9,10,1000)
print(f"Lotka-Volterra alpha { 1 } beta { 0.1 } delta { 0.075 } gamma { 1.5 } from prey { 40 } and predator { 9 }: prey {x1:.4f} and predator {y1:.4f} at time { 10 }")
